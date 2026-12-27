// Loads films without blocking the site. Every page shares one connection to the server. When a browser cancels a
// half-read video download (pause, loop, seek, unload), this host never confirms it over HTTP/3 and that part of the
// connection is lost; a film that is only paused holds its part too. After about a dozen, nothing loads any more.
// So short films are fetched in small complete pieces and played from memory. Leaving a film stops after the piece.
window.Films = (() => {
  'use strict';
  const games = document.currentScript.hasAttribute('data-games');
  let suspended = false;
  const KEEP = games ? 0 : 6e7, AT_ONCE = games ? 1 : 2, store = new Map(); let queue = [], busy = 0, leaving = 0;
  let piece = 524288; // Grows and shrinks so that a piece takes about half a second, also on a slow connection.
  // HTTP/2 confirms a cancelled download, so there a slow line may stream a film directly and start it sooner.
  const http3 = () => performance.getEntriesByType('resource').concat(performance.getEntriesByType('navigation')).some(e => e.name.startsWith(location.origin) && /^h3|quic/.test(e.nextHopProtocol));
  const users = url => [...document.querySelectorAll('video')].filter(v => v.film === url);
  function attach(v, src) { v.src = src; v.dispatchEvent(new Event('filmready')); }
  function open(v, url) {
    if (suspended || (games && !v.controls && watching())) {
      if ('scrub' in v.dataset) queueMicrotask(() => v.dispatchEvent(new Event('letgo')));
      return;
    }
    previews.delete(v);
    if (v.film === url) return; close(v); v.film = url;
    const s = store.get(url); if (s) { store.delete(url); store.set(url, s); } // newest last
    if (s?.src) return attach(v, s.src);
    queue = [url, ...queue.filter(u => u !== url)]; setTimeout(pump, 180); // Not for films that are only scrolled past.
  }
  function close(v) {
    previews.delete(v);
    if (!v.film) return;
    const url = v.film;
    v.film = null;
    if (games && !users(url).length) {
      const s = store.get(url);
      if (s?.busy) { s.controller.abort(); store.delete(url); }
    }
    if (v.getAttribute('src')) { v.pause(); v.removeAttribute('src'); v.load(); }
    v.dispatchEvent(new Event('letgo')); tidy();
  }
  function tidy(limit = KEEP) {
    let sum = 0; for (const s of store.values()) sum += s.size;
    for (const [url, s] of store) { if (sum <= limit) break; if (s.busy || users(url).length) continue; if (s.src) URL.revokeObjectURL(s.src); store.delete(url); sum -= s.size; }
  }
  function pump() {
    while (!suspended && !leaving && busy < AT_ONCE && queue.length) {
      const url = queue.shift(), current = store.get(url);
      // pageshow may have queued this URL during the initial range fetch.
      // Completed entries have already released their parts. Reassembling
      // them would replace the playing Blob with a zero-byte video.
      if (current?.src || current?.busy || !users(url).length) continue;
      busy++;
      fill(url).finally(() => { busy--; pump(); });
    }
  }
  async function fill(url) {
    const s = store.get(url) || { parts: [], size: 0, total: Infinity }; store.set(url, s); s.busy = true; s.controller = new AbortController();
    try {
      while (s.size < s.total) {
        if (leaving || !users(url).length) return;
        const from = performance.now(), r = await fetch(url, { priority: 'low', signal: s.controller.signal, headers: { Range: `bytes=${s.size}-${Math.min(s.size + piece, s.total) - 1}` } });
        if (!r.ok) throw Error(r.status);
        const b = await r.blob(); if (s.controller.signal.aborted) return; if (r.status === 200) { s.parts = []; s.size = 0; s.total = b.size; } else s.total = +r.headers.get('content-range').split('/')[1];
        if (!b.size) throw Error('empty'); s.parts.push(b); s.size += b.size;
        piece = Math.round(Math.max(262144, Math.min(1048576, piece * 2, b.size / (performance.now() - from) * 500)));
        const wait = (s.total - s.size) / (b.size / (performance.now() - from));
        if (wait > 5000 && !http3() && !users(url).some(v => 'scrub' in v.dataset || v.classList.contains('motion-video'))) { store.delete(url); for (const v of users(url)) attach(v, url); return; }
      }
      s.src = URL.createObjectURL(new Blob(s.parts, { type: 'video/mp4' })); s.parts = [];
      for (const v of users(url)) attach(v, s.src);
    } catch (e) { if (s.controller.signal.aborted) return; store.delete(url); for (const v of users(url)) attach(v, url); } // The browser's own loading still works.
    finally { s.busy = false; tidy(); }
  }

  // Long films and films with controls stream from the server. Only the one being watched stays connected.
  const all = () => [...document.querySelectorAll('video:not(.motion-video)')]; // experience.js looks after .motion-video.
  const spot = new WeakMap(), seen = new WeakSet();
  function drop(v) {
    if (v.film) return games ? park(v) : close(v);
    if (!v.currentSrc || v.preload === 'none' && !v.readyState && v.networkState !== 2) return;
    // WebKit can refill every already-played video when load() is
    // called with a src, even with preload="none". Detach offscreen.
    if (games && v.controls && !screen(v)) return park(v);
    if (games && v.controls) return;
    if (v.currentTime > 0 && !v.ended) spot.set(v, [v.currentSrc, v.currentTime]);
    v.pause(); v.preload = 'none'; v.load();
  }
  document.addEventListener('loadedmetadata', e => { const v = e.target, s = spot.get(v); if (!s) return; spot.delete(v); if (s[0] === v.currentSrc && !v.currentTime) v.currentTime = s[1]; }, true);
  const free = v => v instanceof HTMLVideoElement && v.paused && !('scrub' in v.dataset); // Films that follow the scroll are always paused. Their page releases them.
  const eye = new IntersectionObserver(list => { for (const { target: v, isIntersecting: on } of list) { if (on) { seen.add(v); if (games) restore(v); } else if (seen.delete(v) && free(v)) drop(v); } });
  for (const v of all()) eye.observe(v);
  document.addEventListener('pause', e => { const v = e.target; if (!suspended && !seen.has(v) && free(v)) setTimeout(() => { if (!suspended && v.paused && !seen.has(v)) drop(v); }); }, true);
  document.addEventListener('play', e => { for (const v of all()) if (v !== e.target && !v.film && free(v)) drop(v); }, true);
  // The next page goes first: no new pieces once a link is followed. A download or mail link leaves the page open, so carry on after a while.
  const resume = () => { clearTimeout(leaving); leaving = 0; for (const v of all().concat([...document.querySelectorAll('.motion-video')])) if (v.film && !store.get(v.film)?.src && !queue.includes(v.film)) queue.push(v.film); pump(); };
  addEventListener('beforeunload', () => { clearTimeout(leaving); leaving = setTimeout(resume, 4000); });
  addEventListener('pageshow', resume);
  // On the Games pages a paused video still holds a decoder, and an entry
  // kept for Back can keep its entire Blob alive. Save URLs and times only.
  const native = new Map(), previews = new Map();
  const isVideo = v => v instanceof HTMLVideoElement;
  const screen = v => {
    const rect = v.getBoundingClientRect();
    return rect.bottom > 0 && rect.top < innerHeight && rect.width > 0;
  };
  function remember(v) {
    if (v.currentTime > 0 && !v.ended && v.currentSrc) spot.set(v, [v.currentSrc, v.currentTime]);
  }
  function park(v) {
    if (v.film) {
      const url = v.film;
      close(v);
      if (!v.classList.contains('motion-video') && !('scrub' in v.dataset)) previews.set(v, url);
    } else if (v.hasAttribute('src') || v.currentSrc || v.srcObject) {
      remember(v);
      const url = v.getAttribute('src');
      if (url && !url.startsWith('blob:') && !v.closest('dialog:not([open])')) native.set(v, url);
      v.pause();
      v.removeAttribute('src');
      if (v.srcObject) v.srcObject = null;
      v.preload = 'none';
      v.load();
    }
  }
  function restore(v) {
    if (suspended || !v.isConnected || v.film || v.hasAttribute('src')) return;
    if (native.has(v)) {
      if (v.closest('dialog:not([open])')) { native.delete(v); return; }
      v.src = native.get(v);
      native.delete(v);
    } else if (previews.has(v) && !watching()) {
      open(v, previews.get(v));
    }
  }
  function releasePage() {
    suspended = true;
    clearTimeout(leaving);
    leaving = 0;
    queue = [];
    for (const v of document.querySelectorAll('video')) park(v);
    for (const s of store.values()) {
      s.controller.abort();
      if (s.src) URL.revokeObjectURL(s.src);
      s.parts = [];
    }
    store.clear();
  }
  function returnPage() {
    if (!suspended || document.hidden) return;
    suspended = false;
    for (const v of native.keys()) if (screen(v)) restore(v);
    for (const v of previews.keys()) if (screen(v)) restore(v);
    // Let each scroll-controlled scene recompute its own orientation and time.
    window.dispatchEvent(new Event('resize'));
  }
  function watching() {
    return games && [...document.querySelectorAll('video[controls]')].some(v => !v.paused && !v.ended);
  }

  // On mobile Safari request short byte ranges. A complete MP4 request
  // could hold up the next page even after its player had been released.
  const phone = matchMedia('(max-width: 900px), (pointer: coarse)').matches || navigator.connection?.saveData;
  const fallback = new WeakMap();
  function trailer(v, mp4) {
    if (!phone || navigator.vendor !== 'Apple Computer, Inc.' || !v.canPlayType('application/vnd.apple.mpegurl')) return mp4;
    const game = location.pathname.split('/').pop().replace(/\.html$/, '');
    const stream = 'media/mobile-trailers/stream/' + game + '.m3u8';
    fallback.set(v, { stream, mp4 });
    return stream;
  }
  function recover(v) {
    const file = fallback.get(v);
    if (!file || suspended || v.getAttribute('src') !== file.stream) return false;
    const t = v.currentTime;
    fallback.delete(v);
    if (v.dataset.small === file.stream) v.dataset.small = file.mp4;
    v.src = file.mp4;
    if (t > 0) spot.set(v, [v.src, t]);
    v.play().catch(() => { v.controls = true; });
    return true;
  }
  if (games) {
    // Keep the ordinary MP4 as a fallback for unsupported playlists,
    // a slow startup or an interrupted segmented stream.
    document.addEventListener('error', e => {
      if (isVideo(e.target) && recover(e.target)) e.stopImmediatePropagation();
    }, true);
    document.addEventListener('play', e => {
      const v = e.target, source = fallback.get(v);
      if (!source || v.getAttribute('src') !== source.stream) return;
      clearTimeout(source.timer);
      source.timer = setTimeout(() => {
        if (fallback.get(v) === source && !v.paused && v.readyState < 2) recover(v);
      }, 8500);
    }, true);
    for (const event of ['playing','pause']) document.addEventListener(event, e => {
      clearTimeout(fallback.get(e.target)?.timer);
    }, true);
    if (phone) {
      for (const v of document.querySelectorAll('video[data-phone]')) v.src = trailer(v,v.dataset.phone);
      for (const v of document.querySelectorAll('#film[data-small],#trailer video[data-small]')) v.dataset.small = trailer(v,v.dataset.small);
    }
    // A trailer link can be tapped before its offscreen player becomes
    // visible. Reattach synchronously to keep the gesture on iOS.
    document.addEventListener('click', e => {
      if (e.target.closest('#watch, a[href="#trailer"]')) {
        const trailer = document.querySelector('#trailer video, #film');
        if (trailer) restore(trailer);
      }
    }, true);
    const visible = new IntersectionObserver(entries => {
      for (const {target: v, isIntersecting} of entries) {
        if (isIntersecting) restore(v);
        else if (v.controls && !v.paused && v !== document.pictureInPictureElement && !v.webkitDisplayingFullscreen) {
          v.pause();
          drop(v);
        }
      }
    });
    for (const v of document.querySelectorAll('video')) visible.observe(v);
    document.addEventListener('play', e => {
      const v = e.target;
      if (!isVideo(v)) return;
      if (suspended) { park(v); return; }
      if (!v.controls) { if (watching()) v.pause(); return; }
      for (const other of document.querySelectorAll('video')) {
        if (other === v) continue;
        if (other.film) park(other);
        else if (!other.paused) { other.pause(); drop(other); }
      }
    }, true);
    const restart = e => {
      if (!isVideo(e.target) || !e.target.controls || suspended || watching()) return;
      for (const v of previews.keys()) if (screen(v)) restore(v);
    };
    document.addEventListener('pause', restart, true);
    document.addEventListener('ended', restart, true);
    addEventListener('pagehide', releasePage);
    addEventListener('pageshow', returnPage);
    document.addEventListener('visibilitychange', () => document.hidden ? releasePage() : returnPage());
  } else {
    addEventListener('pagehide', () => { queue = []; for (const v of all()) { v.pause(); drop(v); } tidy(0); });
  }

  return { open, close, trailer };
})();
