// Dragon Wings page: a silent opening, the trailer on request, and one film per realm. The film nearest the middle plays.
(() => {
  'use strict';
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData, small = matchMedia('(max-width: 900px)').matches;
  const film = document.getElementById('film'), first = film.closest('.first'), reels = [...document.querySelectorAll('.wings video[data-poster]')], file = v => small && v.dataset.small || v.dataset.src;
  let watching = false, now = null, raf = 0, rest = 0; const wake = () => { if (!raf) raf = requestAnimationFrame(look); };
  const opening = () => { watching = false; film.controls = false; film.muted = film.loop = true; first.classList.remove('playing'); film.removeAttribute('src'); film.load(); if (!calm) Films.open(film, film.dataset.opening); };
  document.getElementById('watch').addEventListener('click', () => { watching = true; now?.pause(); Films.close(film); film.loop = film.muted = false; film.controls = true; film.src = file(film); first.classList.add('playing'); scrollTo({ top: 0, behavior: 'instant' }); film.play().catch(() => {}); film.focus({ preventScroll: true }); });
  film.addEventListener('ended', opening); film.addEventListener('filmready', wake);
  addEventListener('keydown', e => { if (e.key === 'Escape' && watching) opening(); });
  const near = new IntersectionObserver(list => { for (const { target: v, isIntersecting: on } of list) if (on) { v.poster = v.dataset.poster; near.unobserve(v); } }, { rootMargin: '900px' });
  for (const v of reels) { near.observe(v); v.addEventListener('filmready', wake); if (calm) { v.controls = true; v.src = file(v); } }
  function look() {
    raf = 0; const H = innerHeight, top = first.getBoundingClientRect().bottom;
    if (watching) { if (top < 0 && !film.paused) film.pause(); } else if (!calm) { if (top < H * .3 || document.hidden) film.pause(); else if (film.film && film.getAttribute('src') && film.paused) film.play().catch(() => {}); }
    if (calm) return; let best = null, gap = 1e9;
    if (!document.hidden) for (const v of reels) { const q = v.getBoundingClientRect(), seen = Math.min(q.bottom, H) - Math.max(q.top, 0), d = Math.abs((q.top + q.bottom) / 2 - H / 2); if (seen > Math.min(q.height, H) * .45 && d < gap) { gap = d; best = v; } }
    if (best !== now) { now?.pause(); now = best; clearTimeout(rest); if (now) rest = setTimeout(start, 160); } else if (now?.film) start();
  }
  function start() { if (!now) return; Films.open(now, file(now)); if (now.getAttribute('src') && now.paused) now.play().catch(() => {}); }
  if (!calm) setTimeout(opening);
  for (const n of ['scroll', 'resize', 'pageshow']) addEventListener(n, wake, { passive: true }); document.addEventListener('visibilitychange', wake); wake();
})();
