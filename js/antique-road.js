// Antique Road page: a silent opening, the trailer on request, the drawing that loses its face, the stone that speaks, one film that follows the scroll
// through ten places, a film for each place, people to listen to, and the theme. Only what is near is loaded, and only one thing sounds at a time.
(() => {
  'use strict';
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData, tall = matchMedia('(max-aspect-ratio: 1/1)'), small = matchMedia('(max-width: 900px)').matches;
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)], M = 'media/antique-road/', shape = () => tall.matches ? 'tall' : 'wide', run = v => v.play().catch(() => {}), clamp = v => Math.max(0, Math.min(1, v));
  if (calm) document.documentElement.classList.add('still');

  // One voice at a time: whoever starts to sound calls hush(name), and the others stop.
  const stops = {}, hush = who => { for (const k in stops) if (k !== who) stops[k](); };

  // The silent opening
  const film = $('#film'), top = $('.opening');
  const opening = () => { top.classList.remove('live'); if (!calm) Films.open(film, `${film.dataset.opening}-${shape()}.mp4`); };
  film.addEventListener('playing', () => top.classList.add('live')); film.addEventListener('filmready', () => wake()); film.addEventListener('letgo', () => top.classList.remove('live'));

  // The trailer, on request, in its own place under the opening
  const show = $('.trailer'), long = $('video', show), press = $('button', show);
  const watch = () => { hush('trailer'); if (!long.getAttribute('src')) long.src = long.dataset[small ? 'small' : 'src']; long.controls = true; show.classList.add('playing'); run(long); long.focus({ preventScroll: true }); };
  stops.trailer = () => long.pause(); press.addEventListener('click', watch); long.addEventListener('play', () => hush('trailer')); long.addEventListener('ended', () => { long.controls = false; show.classList.remove('playing'); long.load(); });
  $('#watch').addEventListener('click', e => { e.preventDefault(); show.scrollIntoView({ behavior: calm ? 'instant' : 'smooth', block: 'center' }); if (!press.disabled) watch(); });

  // The face goes while the third sentence passes the middle of the screen.
  const face = $('.sheet .drawn'), third = $$('.tale p')[2];

  // The stone: it wakes, says one line, and then another in a voice she knows.
  const listen = $('#listen'), said = $('.said'); let told = null;
  const LINES = [['stone-1.mp3', '“Two plates. Two cups. He lays them every evening, and he never clears the second.”'], ['stone-2.mp3', 'Then, in Isaura’s own voice, only older: “Isaura. When you find that table, do not ask him her name.”']];
  stops.stone = () => { if (!told) return; for (const a of told) a.pause(); told = null; listen.textContent = 'Listen to the stone'; };
  listen.addEventListener('click', () => {
    if (told) { stops.stone(); said.textContent = ''; return; }
    hush('stone'); const hum = new Audio(M + 'stone-wakes.mp3'), lines = LINES.map(([f]) => new Audio(M + f)), mine = told = [hum, ...lines]; hum.volume = .5; run(hum); listen.textContent = 'Stop'; said.textContent = '…';
    const say = i => { if (told !== mine) return; if (i === lines.length) return stops.stone(); said.textContent = LINES[i][1]; lines[i].onended = () => setTimeout(say, 900, i + 1); run(lines[i]); }; setTimeout(say, 1600, 0);
  });

  // The road: scroll position is film time. Each place holds EACH seconds, and the next one dissolves in over its first half second.
  const walk = $('.walk'), hold = $('.hold'), road = $('video', hold), signs = $$('.sign li'), land = $('.disc i'), EACH = 2.1, LONG = signs.length * EACH + .5; let file = '', at = 0, shown = 0;
  road.dataset.scrub = ''; road.addEventListener('loadeddata', () => { hold.classList.add('ready'); wake(); }); road.addEventListener('letgo', () => { file = ''; hold.classList.remove('ready'); }); road.addEventListener('seeked', () => wake());
  const spots = signs.map(s => [+s.dataset.x, +s.dataset.z]);
  const place = t => {
    const n = Math.min(signs.length - 1, Math.max(0, Math.floor((t - .25) / EACH))); if (n !== shown) { signs[shown].classList.remove('on'); signs[n].classList.add('on'); shown = n; }
    const i = Math.min(signs.length - 1, Math.floor(t / EACH)), k = i ? clamp((t - i * EACH) / .5) : 1, e = k * k * (3 - 2 * k), a = spots[Math.max(0, i - 1)], b = spots[i], half = land.parentElement.clientWidth / 2;
    const px = v => (v / 8192 + .5) * 900; land.style.transform = `translate(${half - px(a[0] + (b[0] - a[0]) * e)}px,${half - px(a[1] + (b[1] - a[1]) * e)}px)`;
  };

  // The films of the places: the one nearest the middle of the screen plays, silently until its sound button is pressed.
  const reels = $$('.reel'); let now = null, heard = null, rest = 0;
  stops.reel = () => { for (const r of reels) { $('video', r).muted = true; $('.sound', r)?.setAttribute('aria-pressed', 'false'); } heard = null; };
  const start = () => { const v = now && $('video', now); if (!v) return; Films.open(v, v.dataset.src); if (v.getAttribute('src') && v.paused) run(v); };
  function pick() {
    if (calm) return; let best = null, gap = 1e9;
    if (!document.hidden && long.paused) for (const r of reels) { const q = r.getBoundingClientRect(), on = Math.min(q.bottom, innerHeight) - Math.max(q.top, 0), d = Math.abs((q.top + q.bottom) / 2 - innerHeight / 2) + Math.abs(q.left + q.right - innerWidth) / 9; if (on > Math.min(q.height, innerHeight) * .45 && d < gap) { gap = d; best = r; } }
    if (heard && heard !== best) { const q = heard.getBoundingClientRect(); if (!document.hidden && q.bottom > 90 && q.top < innerHeight - 90) best = heard; else stops.reel(); }
    if (best === now) return; if (now) $('video', now).pause(); now = best; clearTimeout(rest); if (now) rest = setTimeout(start, now === heard ? 0 : 200);
  }
  const near = new IntersectionObserver(list => { for (const e of list) if (e.isIntersecting) { const t = e.target; if (t === walk) land.style.backgroundImage = `url(${land.dataset.land})`; else { const v = $('video', t); v.poster = v.dataset.poster; } near.unobserve(t); } }, { rootMargin: '800px' }); near.observe(walk);
  for (const r of reels) {
    const v = $('video', r), b = $('.sound', r); near.observe(r); v.addEventListener('filmready', () => { if (now === r) start(); });
    if (calm) { v.controls = true; v.muted = v.loop = false; v.src = v.dataset.src; v.addEventListener('play', () => { for (const o of $$('video')) if (o !== v) o.pause(); }); b.remove(); continue; }
    b.addEventListener('click', () => { const on = heard !== r; hush(); if (!on) return; heard = r; v.muted = false; b.setAttribute('aria-pressed', 'true'); pick(); if (now === r) start(); });
  }

  // People
  const faces = $$('.face'); let talks = null;
  stops.person = () => { if (!talks) return; const v = $('video', talks); talks.classList.remove('talks'); talks = null; v.pause(); if (v.readyState) v.currentTime = 0; };
  for (const b of faces) { const v = $('video', b); near.observe(b); v.addEventListener('filmready', () => { if (talks === b) run(v); }); v.addEventListener('ended', () => { if (talks === b) stops.person(); });
    b.addEventListener('click', () => { const on = talks !== b; hush(); if (!on) return; talks = b; b.classList.add('talks'); Films.open(v, v.dataset.src); if (v.getAttribute('src')) run(v); }); }

  // The theme
  const key = $('#theme'), line = $('.line i'); let theme = null;
  stops.theme = () => { theme?.pause(); key.setAttribute('aria-pressed', 'false'); key.setAttribute('aria-label', 'Play the theme'); };
  key.addEventListener('click', () => { if (theme && !theme.paused) return stops.theme(); hush('theme'); if (!theme) { theme = new Audio(M + 'theme.mp3'); theme.addEventListener('timeupdate', () => { line.style.transform = `scaleX(${theme.currentTime / (theme.duration || 1e9)})`; }); theme.addEventListener('ended', () => stops.theme()); } run(theme); key.setAttribute('aria-pressed', 'true'); key.setAttribute('aria-label', 'Pause the theme'); });

  let raf = 0; const wake = () => { raf ||= requestAnimationFrame(step); };
  function step() {
    raf = 0; const H = innerHeight, first = top.getBoundingClientRect().bottom;
    if (!calm) { if (first < H * .15 || document.hidden) film.pause(); else if (!film.film) opening(); else if (film.paused && film.getAttribute('src')) run(film); }
    if (!long.paused) { const q = show.getBoundingClientRect(); if (q.bottom < 0 || q.top > H * 1.5 || document.hidden) long.pause(); }
    if (talks) { const q = talks.getBoundingClientRect(); if (q.bottom < 0 || q.top > H || document.hidden) stops.person(); }
    if (told && (document.hidden || listen.getBoundingClientRect().bottom < -H || listen.getBoundingClientRect().top > 2 * H)) stops.stone();
    pick(); if (calm || document.hidden) return;
    const f = third.getBoundingClientRect(); const phone = tall.matches || innerWidth <= 820; face.style.opacity = 1 - clamp((H * (phone ? .92 : .78) - f.top) / (H * (phone ? .3 : .5)));
    const q = walk.getBoundingClientRect(); if (q.top > H * 1.2 || q.bottom < -H * .5) { if (file && (q.top > H * 1.8 || q.bottom < -H)) Films.close(road); return; }
    const want = `${walk.dataset.film}-${shape()}.mp4`; if (file !== want) { road.preload = 'auto'; Films.open(road, want); file = want; }
    const goal = clamp(-q.top / (q.height - H)) * (LONG - .06); at += (goal - at) * .2; if (Math.abs(goal - at) < .004) at = goal; place(at);
    if (road.duration && !road.seeking && Math.abs(road.currentTime - at) > .015) road.currentTime = Math.min(at, road.duration - .04);
    if (at !== goal) wake();
  }
  place(0); if (!calm) setTimeout(opening); tall.addEventListener('change', () => { opening(); wake(); });
  addEventListener('scroll', wake, { passive: true }); addEventListener('resize', wake); addEventListener('pageshow', wake); addEventListener('pagehide', () => hush()); document.addEventListener('visibilitychange', wake); wake();
})();
