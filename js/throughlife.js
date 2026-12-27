// Snowboarding Through Life: the opening film, one film per run, and the pencil lines. Nothing loads before it is near.
(() => {
  'use strict';
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData, small = matchMedia('(max-width: 900px)').matches;
  const $$ = s => [...document.querySelectorAll(s)], film = document.getElementById('film'), top = film.closest('.trailer'), loud = top.querySelector('.loud'), reels = $$('.reel');

  // First screen: a silent opening. With a trailer on the page, its button plays that with sound.
  const opening = () => { film.querySelector('track')?.remove(); film.controls = false; film.muted = film.loop = true; top.classList.remove('playing'); if (calm || !film.film) { film.removeAttribute('src'); film.load(); } if (!calm) Films.open(film, film.dataset.opening); };
  let watching = false, raf = 0; const wake = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; look(); }); };
  film.addEventListener('filmready', wake); if (!calm) setTimeout(opening);
  loud?.addEventListener('click', () => {
    watching = true; quiet(); Films.close(film); film.loop = film.muted = false; film.controls = true; film.src = film.dataset[small ? 'small' : 'src'];
    const words = document.createElement('track'); Object.assign(words, { kind: 'captions', label: 'English', srclang: 'en', src: film.dataset.captions, default: true }); film.querySelector('track')?.remove(); film.append(words);
    top.classList.add('playing'); scrollTo({ top: 0, behavior: 'instant' }); film.play().catch(() => {}); film.focus({ preventScroll: true });
  });
  film.addEventListener('ended', () => { watching = false; opening(); });

  // Films of the runs: the one nearest the middle of the screen plays, silently until its sound button is pressed.
  let heard = null;
  function quiet() { for (const r of reels) { r.querySelector('video').muted = true; r.querySelector('.sound')?.setAttribute('aria-pressed', 'false'); } heard = null; }
  for (const r of reels) {
    const v = r.querySelector('video'), b = r.querySelector('.sound');
    if (calm) { v.controls = true; b?.remove(); v.muted = false; v.src = v.dataset.src; v.addEventListener('play', () => { for (const o of $$('video')) if (o !== v) o.pause(); }); continue; }
    b?.addEventListener('click', () => { const on = heard !== r; quiet(); if (!on) return; heard = r; v.muted = false; b.setAttribute('aria-pressed', 'true'); if (!film.paused) film.pause(); pick(); });
  }
  const near = new IntersectionObserver(list => { for (const e of list) if (e.isIntersecting) { const v = e.target.querySelector('video'); v.poster = v.dataset.poster; near.unobserve(e.target); } }, { rootMargin: '600px' });
  for (const r of reels) { near.observe(r); r.querySelector('video').addEventListener('filmready', () => wake()); }
  let now = null, rest = 0;
  function pick() {
    if (calm) return; let best = null, gap = 1e9;
    if (!document.hidden) for (const r of reels) { const q = r.getBoundingClientRect(), seen = Math.min(q.bottom, innerHeight) - Math.max(q.top, 0), d = Math.abs((q.top + q.bottom) / 2 - innerHeight / 2) + Math.abs(q.left) * .1; if (seen > Math.min(q.height, innerHeight) * .5 && d < gap) { gap = d; best = r; } }
    if (heard && best !== heard) { const q = heard.getBoundingClientRect(); if (!document.hidden && q.bottom > 80 && q.top < innerHeight - 80) best = heard; else quiet(); }
    if (best === now) { if (now?.querySelector('video').film) start(); return; }
    now?.querySelector('video').pause(); now = best; clearTimeout(rest); if (!now) return;
    rest = setTimeout(start, now === heard ? 0 : 200);
  }
  function start() {
    const v = now.querySelector('video'); Films.open(v, v.dataset.src); if (v.getAttribute('src') && v.paused) v.play().catch(() => {});
  }

  // The opening film runs only while it is on screen.
  function look() {
    if (!calm && !watching) { const on = !document.hidden && film.getBoundingClientRect().bottom > innerHeight * .15; if (on && film.getAttribute('src')) { if (film.paused) film.play().catch(() => {}); } else if (!on) film.pause(); }
    pick();
  }
  for (const e of ['scroll', 'resize']) addEventListener(e, wake, { passive: true }); document.addEventListener('visibilitychange', wake);

  // The line of each run is drawn once, when it comes into view.
  if (!calm) { document.documentElement.classList.add('draw'); const pen = new IntersectionObserver(list => { for (const e of list) if (e.isIntersecting) { e.target.closest('.ride').classList.add('on'); pen.unobserve(e.target); } }, { rootMargin: '0px 0px -12% 0px' }); for (const p of $$('.pencil')) pen.observe(p); }
  look();
})();
