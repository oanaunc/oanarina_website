// Racing Speed page. A film loads only when it is close to the screen, and only one plays at a time.
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
  const tall = matchMedia('(max-aspect-ratio: 1/1)'), small = matchMedia('(max-width: 900px)').matches;
  const cut = (name) => `media/racing-speed/${name}-${tall.matches ? 'tall' : 'wide'}`;
  const run = (v) => v.play().catch(() => {});
  if (calm) document.documentElement.classList.add('calm');

  // Opening film, silent. The button swaps in the trailer with its music.
  const film = $('#film'), start = $('.rs-start');
  let watching = false, hush = () => {};
  const opening = () => { watching = false; start.classList.remove('playing'); film.controls = false; film.muted = film.loop = true; film.poster = cut('opening') + '.jpg'; if (calm || !film.film) { film.removeAttribute('src'); film.load(); } if (!calm) Films.open(film, cut('opening') + '.mp4'); };
  film.addEventListener('filmready', () => wake()); setTimeout(opening);
  $('.watch').addEventListener('click', () => {
    watching = true; hush(); Films.close(film); film.loop = film.muted = false; film.controls = true; film.poster = 'media/racing-speed/trailer.jpg';
    film.src = Films.trailer(film, `media/racing-speed/trailer${small ? '-small' : ''}.mp4`); start.classList.add('playing'); scrollTo({ top: 0, behavior: 'instant' }); run(film); film.focus({ preventScroll: true });
  });
  film.addEventListener('ended', opening);

  // Twelve circuits on one screen. When a film ends the next road follows.
  const roads = $$('.pick button'), show = $('#road'), ear = $('.ear'); let road = 0;
  const pick = (i, go) => {
    road = (i + 12) % 12; const b = roads[road]; roads.forEach((x) => x.setAttribute('aria-pressed', x === b));
    $('#road-name').textContent = b.dataset.name; $('#road-text').textContent = b.dataset.text; $('#road-more').textContent = `${b.dataset.km} km · ${b.dataset.car}`;
    const n = 'media/racing-speed/road-' + String(road + 1).padStart(2, '0'); show.poster = n + '.jpg'; show.setAttribute('aria-label', `${b.dataset.name}, driven in the ${b.dataset.car}`);
    show.dataset.file = n + '.mp4'; Films.close(show); if (go) begin(show);
  };
  roads.forEach((b, i) => b.addEventListener('click', () => pick(i, true)));
  show.addEventListener('ended', () => { if (!calm) pick(road + 1, true); });
  hush = () => { show.muted = true; ear.setAttribute('aria-pressed', 'false'); };
  ear.addEventListener('click', () => { const on = show.muted; show.muted = !on; ear.setAttribute('aria-pressed', on); if (on) { film.pause(); begin(show); } });

  // Garage: each car has a second and a half. Choosing a name stops the turntable on it.
  const cars = $('#cars'), names = $$('.names button'), EACH = 1.5; let held = -1, car = -1;
  const label = (i) => { if (i === car || !names[i]) return; car = i; names.forEach((b, n) => b.setAttribute('aria-pressed', n === i)); $('#car-name').textContent = names[i].textContent; $('#car-kind').textContent = names[i].dataset.kind; };
  // The name follows the frame on screen, not the clock, so it never trails the car.
  const turn = (t) => { if (held < 0) label(Math.min(17, Math.floor(t / EACH + .001))); else if (t > (held + 1) * EACH - .09) cars.pause(); };
  if (cars.requestVideoFrameCallback) { const each = (_, m) => { if (!cars.seeking) turn(m.mediaTime); cars.requestVideoFrameCallback(each); }; cars.requestVideoFrameCallback(each); }
  else { const watch = () => { if (cars.readyState > 1 && !cars.seeking) turn(cars.currentTime); if (!cars.paused) requestAnimationFrame(watch); }; cars.addEventListener('play', watch); cars.addEventListener('seeked', watch); }
  cars.addEventListener('loadedmetadata', () => { if (held < 0) return; cars.currentTime = held * EACH + .02; if (!calm) run(cars); });
  names.forEach((b, i) => b.addEventListener('click', () => {
    if (held === i) { held = -1; run(cars); return; }
    held = i; label(i); const jump = () => { cars.currentTime = i * EACH + .02; if (!calm) run(cars); };
    if (cars.readyState) jump(); else Films.open(cars, cut('cars') + '.mp4');
  }));

  // Paint
  const coats = $$('.rs-paint input'), panel = $('.rs-paint');
  const coat = (c) => { const src = `${cut('paint-' + c.value)}.webp`, img = new Image(); img.alt = ''; img.src = src; img.decode().catch(() => {}).then(() => { if (!c.checked) return; const old = $$('img', panel); panel.prepend(img); if (old[0]) panel.insertBefore(old[0], img); requestAnimationFrame(() => requestAnimationFrame(() => img.classList.add('on'))); setTimeout(() => old.forEach((o) => o.remove()), 450); }); $('.tins output').textContent = c.dataset.say; };
  coats.forEach((c) => c.addEventListener('change', () => coat(c)));

  // Films that simply play while they fill the screen.
  const loops = [cars, show, $('#seats'), $('#tour')];
  const source = (v) => { if (v === show) return v.dataset.file; return cut(v.id) + '.mp4'; };
  function begin(v) { Films.open(v, source(v)); if (v.getAttribute('src') && v.paused) run(v); }
  loops.forEach((v) => v.addEventListener('filmready', () => { if (v === playing || v === show && !show.muted) run(v); }));
  const near = new IntersectionObserver((list) => { for (const e of list) if (e.isIntersecting) { const v = e.target; near.unobserve(v); if (v === panel) coat(coats.find((c) => c.checked)); else if (v !== show) v.poster = cut(v.id) + '.jpg'; } }, { rootMargin: '700px' });
  [...loops, panel].forEach((v) => near.observe(v));
  if (calm) { loops.forEach((v) => { v.controls = v !== cars; v.muted = v !== show; if (v !== cars) v.src = source(v); }); ear.remove(); }
  tall.addEventListener('change', () => { if (!watching) opening(); [cars, $('#seats'), $('#tour')].forEach((v) => { v.poster = cut(v.id) + '.jpg'; if (v.film) Films.open(v, source(v)); }); if ($('img', panel)) coat(coats.find((c) => c.checked)); wake(); });

  // One lap. Scroll position is film time, and film time is a place on the 14.4 km circuit.
  const lap = $('.rs-lap'), hold = $('.hold', lap), v = $('video', lap), signs = $$('li', lap), at = signs.map((s) => +s.dataset.at), heights = JSON.parse(lap.dataset.heights);
  const line = $('.done', lap), dot = $('circle', lap), total = line.getTotalLength(), km = $('#km'), up = $('#up');
  line.style.strokeDasharray = total; const LONG = 16.4; let file = '', seen = 0;
  // The dissolve between two places takes .4 s. The dot covers the kilometres in between during it.
  const metres = (t) => { const i = Math.min(7, Math.floor(t / 2)), s = t - i * 2, here = at[i] + 50 * s; if (!i || s > .4) return here; const from = at[i - 1] + 50 * (s + 2), k = s / .4; return from + (here - from) * k * k * (3 - 2 * k); };
  const place = (t) => {
    const m = metres(t), l = total * m / 14400, p = line.getPointAtLength(l), h = m / 100, a = heights[Math.floor(h)], b = heights[Math.min(143, Math.floor(h) + 1)];
    line.style.strokeDashoffset = total - l; dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y); km.textContent = (m / 1000).toFixed(1); up.textContent = Math.round(a + (b - a) * (h % 1));
    const n = Math.min(7, Math.max(0, Math.floor((t - .2) / 2))); signs.forEach((s, i) => s.classList.toggle('on', i === n));
  };
  v.dataset.scrub = ''; v.addEventListener('loadeddata', () => { hold.classList.add('ready'); wake(); }); v.addEventListener('letgo', () => { file = ''; hold.classList.remove('ready'); }); v.addEventListener('seeked', () => wake());
  let raf = 0, playing = null; const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };
  function frame() {
    raf = 0; const H = innerHeight, top = start.getBoundingClientRect().bottom;
    if (watching) { if (top < 0) film.pause(); } else if (!calm) { if (top < H * .15 || document.hidden) film.pause(); else if (!film.film) opening(); else if (film.paused && film.getAttribute('src') && show.muted) run(film); }
    if (calm) return;
    if (document.hidden) { playing?.pause(); playing = null; return; }
    let best = null, gap = 1e9;
    if (!document.hidden && !(watching && !film.paused)) for (const x of loops) { const q = x.getBoundingClientRect(), part = Math.min(q.bottom, H) - Math.max(q.top, 0), off = Math.abs((q.top + q.bottom) / 2 - H / 2); if (part > Math.min(q.height, H) * (x === show && !show.muted ? .12 : .4) && off < gap) { gap = off; best = x; } }
    if (best !== playing) { playing?.pause(); if (playing === show) hush(); playing = best; if (best) begin(best); }
    const q = lap.getBoundingClientRect();
    if (q.top > H * 1.2 || q.bottom < -H * .5) { if (file && (q.top > H * 1.6 || q.bottom < -H)) Films.close(v); return; }
    const want = cut('lap') + '.mp4'; if (file !== want) { v.preload = 'auto'; Films.open(v, want); file = want; }
    const goal = Math.max(0, Math.min(1, -q.top / (q.height - H))) * (LONG - .05); seen += (goal - seen) * .2; if (Math.abs(goal - seen) < .004) seen = goal;
    place(seen); if (v.duration && !v.seeking && Math.abs(v.currentTime - seen) > .015) v.currentTime = Math.min(seen, v.duration - .04);
    if (seen !== goal) wake();
  }
  pick(0, false); if (calm) show.src = show.dataset.file; place(0);
  addEventListener('scroll', wake, { passive: true }); addEventListener('resize', wake); addEventListener('pagehide', () => { playing = null; }); addEventListener('pageshow', wake); document.addEventListener('visibilitychange', () => { if (document.hidden) { playing?.pause(); playing = null; if (watching) film.pause(); } wake(); }); wake();
})();
