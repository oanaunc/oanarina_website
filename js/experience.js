/* Progressive enhancement: native scrolling scrubs Higgsfield films over original headers. */
(() => {
  'use strict';
  const name = location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
  const config = window.OANA_MOTION?.[name];
  if (!config) return;
  const stage = document.querySelector(name === 'index' ? '.hero-area' : '.music-hero, header ~ section, .header-area ~ section');
  if (!stage) return;
  const root = document.documentElement;
  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  let disabled = mq.matches;
  try { disabled ||= localStorage.getItem('oana-motion') === 'off'; } catch (_) {}
  const saveData = Boolean(navigator.connection?.saveData);
  let pageActive = true;
  function releaseVideo(video) {
    if (!video.getAttribute('src') && !video.film) return;
    if (video.film) { window.Films.close(video); return; }
    video.pause();
    video.removeAttribute('src');
    // Pause alone retains buffers. Reset the media element to abort loading/decoding.
    video.load();
  }
  // Reuse the first-generation car drawing film behind the contact form.
  const contact = name === 'index' ? document.querySelector('#contact') : null;
  let contactFilm = null, contactNear = false;
  function syncContactFilm() {
    if (!contactFilm) return;
    const active = contactNear && pageActive && !disabled && !saveData && !document.hidden;
    contact.classList.toggle('contact-in-view', active);
    if (active) {
      if (!contactFilm.getAttribute('src')) contactFilm.src = 'media/motion/drawing.mp4';
      contactFilm.play().catch(() => {}); // The artwork still remains if autoplay is unavailable.
    } else {
      contactFilm.parentElement.classList.remove('film-ready');
      releaseVideo(contactFilm);
    }
  }
  if (contact) {
    contact.classList.add('contact-motion');
    const backdrop = document.createElement('div');
    backdrop.className = 'contact-art-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');
    contactFilm = document.createElement('video');
    contactFilm.muted = true; contactFilm.loop = true; contactFilm.playsInline = true;
    contactFilm.setAttribute('muted', ''); contactFilm.setAttribute('playsinline', '');
    contactFilm.preload = 'none'; contactFilm.tabIndex = -1; contactFilm.playbackRate = .65;
    contactFilm.addEventListener('playing', () => backdrop.classList.add('film-ready'));
    contactFilm.addEventListener('error', () => backdrop.classList.remove('film-ready'));
    backdrop.append(contactFilm); contact.prepend(backdrop);
    new IntersectionObserver(entries => {
      contactNear = entries[0].isIntersecting; syncContactFilm();
    }, {rootMargin: '100px'}).observe(contact);
    contact.addEventListener('pointermove', event => {
      if (disabled || event.pointerType !== 'mouse') return;
      const rect = contact.getBoundingClientRect();
      contact.style.setProperty('--contact-light-x', `${(event.clientX - rect.left) / rect.width * 100}%`);
      contact.style.setProperty('--contact-light-y', `${(event.clientY - rect.top) / rect.height * 100}%`);
    });
    contact.addEventListener('pointerleave', () => {
      contact.style.removeProperty('--contact-light-x'); contact.style.removeProperty('--contact-light-y');
    });
    document.addEventListener('visibilitychange', syncContactFilm);
  }
  let near = false, target = 0, scheduled = null, carouselStopped = false;
  const artist = name === 'index' ? document.querySelector('.featured-artist-area') : null;
  const portrait = artist?.querySelector('.featured-artist-thumb');
  let portraitX = 0, portraitY = 0;
  if (portrait) {
    artist.classList.add('artist-motion');
    const orbit = document.createElement('span');
    orbit.className = 'portrait-orbit';
    orbit.setAttribute('aria-hidden', 'true');
    portrait.append(orbit);
    portrait.addEventListener('pointermove', event => {
      if (disabled || event.pointerType !== 'mouse') return;
      const rect = portrait.getBoundingClientRect();
      portraitX = (event.clientX - rect.left) / rect.width - .5;
      portraitY = (event.clientY - rect.top) / rect.height - .5;
      schedule();
    });
    portrait.addEventListener('pointerleave', () => { portraitX = 0; portraitY = 0; schedule(); });
  }
  const wrapper = document.createElement('div'); wrapper.className = 'motion-scroll';
  stage.before(wrapper); wrapper.append(stage); stage.classList.add('motion-stage');
  const after = document.createElement('span'); after.id = 'motion-content'; wrapper.after(after);
  const toolbar = document.createElement('div'); toolbar.className = 'motion-toolbar'; toolbar.setAttribute('aria-label', 'Animation controls');
  const toggle = document.createElement('button'); toggle.type = 'button';
  const skip = document.createElement('a'); skip.href = '#motion-content'; skip.textContent = 'Skip animation ↓';
  toolbar.append(toggle, skip); document.body.append(toolbar);
  const timeline = document.createElement('div'); timeline.className = 'motion-timeline'; timeline.setAttribute('aria-hidden', 'true'); document.body.append(timeline);
  const cue = document.createElement('div'); cue.className = 'motion-scroll-cue'; cue.setAttribute('aria-hidden','true'); cue.innerHTML = 'SCROLL TO BRING THIS IMAGE TO LIFE <span>↓</span>'; stage.append(cue);
  const videos = [];
  const backgrounds = name === 'index' ? [...stage.querySelectorAll('.slide-img')] : [stage];
  backgrounds.forEach((background, index) => {
    const video = document.createElement('video'); video.className = 'motion-video'; video.muted = true; video.playsInline = true; video.preload = 'none';
    video.setAttribute('muted', ''); video.setAttribute('playsinline',''); video.setAttribute('aria-hidden','true'); video.tabIndex = -1;
    video.dataset.src = name === 'index' && background.style.backgroundImage.includes('bg-2.jpg') ? config.secondSrc : config.src;
    background.prepend(video);
    const item = { video, ready: false, failed: false, time: 0 };
    video.addEventListener('loadeddata', () => { if (video.getAttribute('src')) { item.ready = true; schedule(); } });
    video.addEventListener('letgo', () => { item.ready = false; video.style.opacity = '0'; });
    video.addEventListener('seeked', () => seek(item));
    video.addEventListener('error', () => {
      if (!video.getAttribute('src')) return;
      item.failed = true; video.style.opacity = '0';
      if (videos.every(v => v.failed)) { cue.textContent = 'EXPLORE THE COLLECTION BELOW ↓'; measure(); }
    });
    videos.push(item);
  });
  if (config.portraitSrc) {
    const portraitFilm = matchMedia('(max-aspect-ratio: 6/5)');
    function chooseFilm() {
      const item = videos[0];
      releaseHeader(item);
      item.failed = false;
      item.video.dataset.src = portraitFilm.matches ? config.portraitSrc : config.src;
      load();
      measure();
    }
    portraitFilm.addEventListener('change', chooseFilm);
    chooseFilm();
  }
  function measure() {
    const height = stage.getBoundingClientRect().height;
    const extended = !disabled && !saveData && !videos.every(v => v.failed);
    wrapper.style.height = `${height + (extended ? innerHeight * 1.15 : 0)}px`;
    stage.style.top = `${Math.min(0, innerHeight - height)}px`;
    schedule();
  }
  function releaseHeader(item) {
    item.ready = false;
    item.video.style.opacity = '0';
    releaseVideo(item.video);
  }
  function load() {
    const enabled = pageActive && !document.hidden && !disabled && !saveData && near;
    // Owl keeps cloned slides in the DOM. Only the currently visible slide needs a decoder.
    const active = enabled ? videos.find(({video, failed}) => !failed &&
      (name !== 'index' || video.closest('.owl-item')?.classList.contains('active'))) : null;
    videos.forEach(item => { if (item !== active) releaseHeader(item); });
    if (active && !active.video.getAttribute('src') && !active.video.film) {
      // Buffer only the active short film where paused random seeks need later frames.
      if (['chronicles', 'samurai-legends', 'gamesbio', 'racing-speed', 'forma', 'ui-tool', 'drawings', 'artbio', 'jackets', 'purses', 'shoes', 'furniture', 'photography'].includes(name)) active.video.preload = 'auto';
      if (window.Films) { window.Films.open(active.video, active.video.dataset.src); return; } // Whole film, no cancelled downloads.
      active.video.src = active.video.dataset.src;
      active.video.load();
    }
  }
  function seek(item) {
    const v = item.video;
    if (name === 'index' && !v.closest('.owl-item')?.classList.contains('active')) return;
    if (!pageActive || document.hidden || disabled || saveData || !near || !item.ready || item.failed || v.seeking || !Number.isFinite(v.duration)) return;
    const next = Math.max(0, Math.min(v.duration - .04, target * v.duration));
    if (Math.abs(v.currentTime - next) > .035) { try { v.currentTime = next; } catch (_) {} }
  }
  function schedule() { if (pageActive && !document.hidden && scheduled === null) scheduled = requestAnimationFrame(update); }
  function update() {
    scheduled = null;
    if (!pageActive || document.hidden) return;
    if (portrait) {
      const bounds = artist.getBoundingClientRect();
      if (disabled || (bounds.bottom > 0 && bounds.top < innerHeight)) {
        const progress = disabled ? .5 : Math.max(0, Math.min(1, (innerHeight - bounds.top) / (innerHeight + bounds.height)));
        artist.style.setProperty('--portrait-lift', `${disabled ? 0 : (progress - .5) * -48}px`);
        artist.style.setProperty('--portrait-scale', String(disabled ? 1 : .97 + progress * .06));
        artist.style.setProperty('--portrait-orbit', `${progress * 150}deg`);
        artist.style.setProperty('--portrait-tilt-x', `${disabled ? 0 : -portraitY * 8}deg`);
        artist.style.setProperty('--portrait-tilt-y', `${disabled ? 0 : portraitX * 8}deg`);
        artist.style.setProperty('--artist-copy-lift', `${disabled ? 0 : (progress - .5) * -18}px`);
      }
    }
    const rect = wrapper.getBoundingClientRect();
    const stickyOffset = Math.max(0, stage.offsetHeight - innerHeight);
    const distance = Math.max(1, wrapper.offsetHeight - stage.offsetHeight);
    target = Math.max(0, Math.min(1, (-rect.top - stickyOffset) / distance));
    stage.classList.toggle('motion-scrubbing', !disabled && target > 0 && target < 1);
    timeline.style.transform = `scaleX(${Math.max(0,Math.min(1,scrollY / Math.max(1,root.scrollHeight-innerHeight)))})`;
    videos.forEach(item => {
      seek(item);
      item.video.style.opacity = !disabled && item.ready && !item.failed ? String(Math.min(1, target * 10)) : '0';
    });
    cue.style.opacity = target > .8 || disabled || saveData ? '0' : '1';
    skip.hidden = rect.bottom < 0 || disabled || saveData;
    if (name === 'index' && window.jQuery?.fn.owlCarousel) {
      const stop = disabled || saveData || !near || (target > 0 && target < 1);
      if (stop !== carouselStopped) {
        window.jQuery('.hero-slides').trigger(stop ? 'stop.owl.autoplay' : 'play.owl.autoplay');
        carouselStopped = stop;
      }
    }
  }
  // A controlled trailer can take the decoder while the header is still
  // intersecting. In that case there may be no new intersection on return.
  const margin = name === 'samurai-legends' ? 0 : 200;
  function resumeHeader(event) {
    if (event.target instanceof HTMLVideoElement && event.target.controls && near &&
        wrapper.getBoundingClientRect().bottom > 0) load();
  }
  document.addEventListener('pause', resumeHeader, true);
  document.addEventListener('ended', resumeHeader, true);
  // load() during teardown can replace a pending pause event with emptied.
  document.addEventListener('emptied', resumeHeader, true);
  const observer = new IntersectionObserver(entries => {
    near = entries[0].isIntersecting;
    load();
    schedule();
  }, {rootMargin:margin + 'px'}); observer.observe(wrapper);
  function applyMotion() {
    root.classList.toggle('motion-off', disabled);
    toggle.textContent = disabled ? 'Motion off' : 'Motion on'; toggle.setAttribute('aria-pressed', String(!disabled));
    toggle.setAttribute('aria-label', disabled ? 'Enable scroll animation' : 'Disable scroll animation');
    measure(); load(); syncContactFilm();
  }
  toggle.addEventListener('click', () => {
    // Keep the viewer at the same content position when removing the extra scroll space.
    const previousBottom = wrapper.getBoundingClientRect().bottom;
    disabled = !disabled;
    try { localStorage.setItem('oana-motion', disabled ? 'off' : 'on'); } catch (_) {}
    applyMotion();
    if (previousBottom < 0) window.scrollBy(0, wrapper.getBoundingClientRect().bottom - previousBottom);
  });
  mq.addEventListener('change', e => { disabled = e.matches; applyMotion(); });
  addEventListener('scroll', schedule, {passive:true}); addEventListener('resize',measure); addEventListener('load',measure);
  const resizeObserver = new ResizeObserver(measure); resizeObserver.observe(stage);
  if (name === 'index' && window.jQuery) {
    window.jQuery('.hero-slides').on('translated.owl.carousel', () => { load(); schedule(); });
  }
  function suspend() {
    if (scheduled !== null) cancelAnimationFrame(scheduled);
    scheduled = null;
    videos.forEach(releaseHeader);
    syncContactFilm();
    if (name === 'index' && window.jQuery?.fn.owlCarousel) {
      window.jQuery('.hero-slides').trigger('stop.owl.autoplay');
      carouselStopped = true;
    }
  }
  function resume() {
    const bounds = wrapper.getBoundingClientRect();
    near = bounds.bottom >= -margin && bounds.top <= innerHeight + margin;
    if (contact) {
      const bounds = contact.getBoundingClientRect();
      contactNear = bounds.bottom >= -100 && bounds.top <= innerHeight + 100;
    }
    applyMotion();
  }
  addEventListener('pagehide', () => { pageActive = false; suspend(); });
  addEventListener('pageshow', () => { pageActive = true; resume(); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) suspend();
    else if (pageActive) resume();
  });
  document.querySelectorAll('.album-thumb img, .single-album img, .track-card img').forEach(img => img.classList.add('motion-image-surface'));
  const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      if (!disabled) entry.target.classList.add('motion-reveal');
      reveal.unobserve(entry.target);
    }
  }), {threshold:.1});
  document.querySelectorAll('.single-album-area, .single-service-area, .track-card, .artist-head, .section-heading, .vesper article').forEach(el => {
    if (!stage.contains(el) && !saveData) reveal.observe(el);
  });
  applyMotion();
})();
