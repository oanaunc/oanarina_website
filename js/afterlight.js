// Afterlight page: the trailer, four scenes that follow the scroll, and one film per track. Nothing loads before it is near.
(() => {
  'use strict';
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData, tall = matchMedia('(max-aspect-ratio: 1/1)'), small = matchMedia('(max-width: 900px)').matches;
  const $$ = s => [...document.querySelectorAll(s)], film = document.getElementById('film'), top = film.closest('.trailer'), loud = top.querySelector('.loud'), reels = $$('.reel');
  if (calm) document.documentElement.classList.add('still');

  // First screen: a silent opening without words. The button plays the trailer itself, with its music.
  const opening = () => { film.controls = false; film.muted = film.loop = true; top.classList.remove('playing'); if (calm) { film.removeAttribute('src'); film.load(); } else { film.src = film.dataset.opening; film.play().catch(() => {}); } };
  let watching = false; if (!calm) opening();
  loud.addEventListener('click', () => {
    watching = true; quiet(); film.loop = film.muted = false; film.controls = true; film.src = film.dataset[small ? 'small' : 'src'];
    top.classList.add('playing'); scrollTo({ top: 0, behavior: 'instant' }); film.play().catch(() => {}); film.focus({ preventScroll: true });
  });
  film.addEventListener('ended', () => { watching = false; opening(); });

  // Track films: the one nearest the middle of the screen plays, silently until its sound button is pressed.
  let heard = null;
  function quiet() { for (const r of reels) { r.querySelector('video').muted = true; r.querySelector('.sound')?.setAttribute('aria-pressed', 'false'); } heard = null; }
  for (const r of reels) {
    const v = r.querySelector('video'), b = r.querySelector('.sound');
    if (calm) { v.controls = true; b?.remove(); v.muted = false; v.src = v.dataset.src; v.addEventListener('play', () => { for (const o of $$('video')) if (o !== v) o.pause(); }); continue; }
    b?.addEventListener('click', () => { const on = heard !== r; quiet(); if (!on) return; heard = r; v.muted = false; b.setAttribute('aria-pressed', 'true'); if (!film.paused) film.pause(); pick(); });
  }
  const near = new IntersectionObserver(list => { for (const e of list) if (e.isIntersecting) { const v = e.target.querySelector('video'); v.poster = v.dataset.poster; near.unobserve(e.target); } }, { rootMargin: '600px' });
  for (const r of reels) near.observe(r);
  let now = null, rest = 0;
  function pick() {
    if (calm) return; let best = null, gap = 1e9;
    if (!document.hidden) for (const r of reels) { const q = r.getBoundingClientRect(), seen = Math.min(q.bottom, innerHeight) - Math.max(q.top, 0), d = Math.abs((q.top + q.bottom) / 2 - innerHeight / 2) + Math.abs(q.left) * .1; if (seen > Math.min(q.height, innerHeight) * .5 && d < gap) { gap = d; best = r; } }
    if (heard && best !== heard) { const q = heard.getBoundingClientRect(); if (!document.hidden && q.bottom > 80 && q.top < innerHeight - 80) best = heard; else quiet(); }
    if (best === now) { if (now?.querySelector('video').getAttribute('src')) now.querySelector('video').play().catch(() => {}); return; }
    now?.querySelector('video').pause(); now = best; clearTimeout(rest); if (!now) return;
    rest = setTimeout(start, now === heard ? 0 : 200);
  }
  function start() {
    const v = now.querySelector('video'); if (!v.getAttribute('src')) v.src = v.dataset.src; v.play().catch(() => {});
  }

  // Scenes: scrolling moves the film. Each is loaded one screen ahead and let go when far away.
  const scenes = $$('.scene').map(el => { const stage = el.querySelector('.stage'), v = stage.querySelector('video'), s = { el, stage, v, lines: [...stage.querySelectorAll('.line')], want: 0, at: 0 }; v.addEventListener('loadeddata', () => { stage.classList.add('ready'); wake(); }); return s; });
  let raf = 0; const wake = () => { if (!raf) raf = requestAnimationFrame(step); };
  function step() {
    raf = 0; let more = false; const H = innerHeight, T = top.getBoundingClientRect();
    if (!calm && !watching) { if (T.bottom < H * .2 || document.hidden) film.pause(); else if (film.paused && film.getAttribute('src') && !heard) film.play().catch(() => {}); } else if (watching && T.bottom < 0 && !film.paused) film.pause();
    pick(); if (calm) return;
    for (const s of scenes) {
      const q = s.el.getBoundingClientRect(), close = q.top < H * 1.05 && q.bottom > -H * .6, file = `${s.el.dataset.film}-${tall.matches ? 'tall' : 'wide'}.mp4`;
      if (close && s.file !== file) { s.file = file; s.stage.classList.remove('ready'); s.v.preload = 'auto'; s.v.src = file; s.v.load(); }
      if (!close) { if (s.file && (q.top > H * 3 || q.bottom < -H * 2)) { s.file = null; s.stage.classList.remove('ready'); s.v.removeAttribute('src'); s.v.load(); } continue; }
      const p = Math.max(0, Math.min(1, -q.top / (q.height - H))); s.lines.forEach((l, i) => l.classList.toggle('on', p >= [.03, .37, .7][i] && p < [.32, .65, 9][i]));
      if (!s.v.duration) continue; s.want = p * (s.v.duration - .05); s.at += (s.want - s.at) * .22; if (Math.abs(s.want - s.at) > .004) more = true; else s.at = s.want;
      if (!s.v.seeking && Math.abs(s.v.currentTime - s.at) > .012) s.v.currentTime = s.at; else if (s.v.seeking) more = true;
    }
    if (more) wake();
  }
  addEventListener('scroll', wake, { passive: true }); addEventListener('resize', wake); document.addEventListener('visibilitychange', () => { if (document.hidden && watching) film.pause(); wake(); }); wake();
})();
