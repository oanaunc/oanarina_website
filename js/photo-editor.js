// Films and comparisons on the Photo Editor page. Films load through Films (js/films.js) so they never block the site.
(() => {
  'use strict';
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const screen = document.querySelector('.pe-screen'), video = screen.querySelector('video'), poster = screen.querySelector('img');
  const pause = document.querySelector('.pe-pause'), title = document.getElementById('pe-now-title'), list = document.querySelector('.pe-steps');
  const films = [...document.querySelectorAll('.pe-strip button')];
  let now = -1, wants = !calm, visible = false, jump = null;

  const label = () => { pause.textContent = wants ? 'Pause' : 'Play'; };
  function play() {
    if (!wants || !visible) return video.pause();
    window.Films.open(video, films[now].dataset.film);
    if (video.getAttribute('src')) video.play().catch(() => {});
  }
  function show(i) {
    now = i; const b = films[i], steps = JSON.parse(b.dataset.steps);
    films.forEach((f, j) => f.setAttribute('aria-pressed', j === i));
    screen.classList.remove('is-ready'); window.Films.close(video);
    poster.src = b.dataset.poster; poster.alt = b.dataset.alt; title.textContent = b.dataset.title;
    list.replaceChildren(...steps.map(([at, text]) => {
      const li = document.createElement('li'), s = document.createElement('button'); s.type = 'button'; s.textContent = text; li.at = at;
      s.onclick = () => { wants = true; label(); if (video.readyState) video.currentTime = at + .05; else jump = at + .05; play(); };
      li.append(s); return li;
    }));
    mark(0); play();
  }
  function mark(t) { let k = 0; [...list.children].forEach((li, i) => { if (t >= li.at) k = i; }); [...list.children].forEach((li, i) => li.classList.toggle('is-now', i === k)); }

  films.forEach((f, i) => { f.onclick = () => { wants = true; label(); show(i); }; });
  pause.onclick = () => { wants = !wants; label(); play(); };
  video.addEventListener('filmready', play);
  video.addEventListener('letgo', () => screen.classList.remove('is-ready'));
  video.addEventListener('loadedmetadata', () => { if (jump !== null) { video.currentTime = jump; jump = null; } });
  video.addEventListener('playing', () => screen.classList.add('is-ready'));
  video.addEventListener('timeupdate', () => mark(video.currentTime));
  video.addEventListener('ended', () => show((now + 1) % films.length));
  show(0); label();
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) play(); else { video.pause(); window.Films.close(video); } }, { threshold: .2 }).observe(screen);

  // Short silent loops further down the page.
  if (!calm) document.querySelectorAll('.pe-loop').forEach(v => {
    let on = false; const go = () => { if (on) v.play().catch(() => {}); };
    v.addEventListener('filmready', go);
    new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) { window.Films.open(v, v.dataset.film); if (v.getAttribute('src')) go(); } else { v.pause(); window.Films.close(v); } }, { threshold: .2 }).observe(v);
  });

  document.querySelectorAll('.pe-pair').forEach(p => { const r = p.querySelector('input'); r.oninput = () => p.style.setProperty('--cut', r.value + '%'); });
})();
