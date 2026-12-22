// Loads films without blocking the site. Every page shares one connection to the server. When a browser cancels a
// half-read video download (pause, loop, seek, unload), this host never confirms it over HTTP/3 and that part of the
// connection is lost; a film that is only paused holds its part too. After about a dozen, nothing loads any more.
// So short films are fetched in small complete pieces and played from memory. Leaving a film stops after the piece.
window.Films = (() => {
  'use strict';
  const KEEP = 6e7, AT_ONCE = 2, store = new Map(); let queue = [], busy = 0, leaving = 0;
  let piece = 524288; // Grows and shrinks so that a piece takes about half a second, also on a slow connection.
  // HTTP/2 confirms a cancelled download, so there a slow line may stream a film directly and start it sooner.
  const http3 = () => performance.getEntriesByType('resource').concat(performance.getEntriesByType('navigation')).some(e => e.name.startsWith(location.origin) && /^h3|quic/.test(e.nextHopProtocol));
  const users = url => [...document.querySelectorAll('video')].filter(v => v.film === url);
  function attach(v, src) { v.src = src; v.dispatchEvent(new Event('filmready')); }
  function open(v, url) {
    if (v.film === url) return; close(v); v.film = url;
    const s = store.get(url); if (s) { store.delete(url); store.set(url, s); } // newest last
    if (s?.src) return attach(v, s.src);
    queue = [url, ...queue.filter(u => u !== url)]; setTimeout(pump, 180); // Not for films that are only scrolled past.
  }
  function close(v) {
    if (!v.film) return; v.film = null;
    if (v.getAttribute('src')) { v.pause(); v.removeAttribute('src'); v.load(); }
    v.dispatchEvent(new Event('letgo')); tidy();
  }
  function tidy(limit = KEEP) {
    let sum = 0; for (const s of store.values()) sum += s.size;
    for (const [url, s] of store) { if (sum <= limit) break; if (s.busy || users(url).length) continue; if (s.src) URL.revokeObjectURL(s.src); store.delete(url); sum -= s.size; }
  }
  function pump() { while (!leaving && busy < AT_ONCE && queue.length) { const url = queue.shift(); if (users(url).length && !store.get(url)?.busy) { busy++; fill(url).finally(() => { busy--; pump(); }); } } }
  async function fill(url) {
    const s = store.get(url) || { parts: [], size: 0, total: Infinity }; store.set(url, s); s.busy = true;
    try {
      while (s.size < s.total) {
        if (leaving || !users(url).length) return;
        const from = performance.now(), r = await fetch(url, { priority: 'low', headers: { Range: `bytes=${s.size}-${Math.min(s.size + piece, s.total) - 1}` } });
        if (!r.ok) throw Error(r.status);
        const b = await r.blob(); if (r.status === 200) { s.parts = []; s.size = 0; s.total = b.size; } else s.total = +r.headers.get('content-range').split('/')[1];
        if (!b.size) throw Error('empty'); s.parts.push(b); s.size += b.size;
        piece = Math.round(Math.max(262144, Math.min(1048576, piece * 2, b.size / (performance.now() - from) * 500)));
        const wait = (s.total - s.size) / (b.size / (performance.now() - from));
        if (wait > 5000 && !http3() && !users(url).some(v => 'scrub' in v.dataset || v.classList.contains('motion-video'))) { store.delete(url); for (const v of users(url)) attach(v, url); return; }
      }
      s.src = URL.createObjectURL(new Blob(s.parts, { type: 'video/mp4' })); s.parts = [];
      for (const v of users(url)) attach(v, s.src);
    } catch (e) { store.delete(url); for (const v of users(url)) attach(v, url); } // The browser's own loading still works.
    finally { s.busy = false; tidy(); }
  }

  // Long films and films with controls stream from the server. Only the one being watched stays connected.
  const all = () => [...document.querySelectorAll('video:not(.motion-video)')]; // experience.js looks after .motion-video.
  const spot = new WeakMap(), seen = new WeakSet();
  function drop(v) {
    if (v.film) return close(v);
    if (!v.currentSrc || v.preload === 'none' && !v.readyState && v.networkState !== 2) return;
    if (v.currentTime > 0 && !v.ended) spot.set(v, [v.currentSrc, v.currentTime]);
    v.pause(); v.preload = 'none'; v.load();
  }
  document.addEventListener('loadedmetadata', e => { const v = e.target, s = spot.get(v); if (!s) return; spot.delete(v); if (s[0] === v.currentSrc && !v.currentTime) v.currentTime = s[1]; }, true);
  const free = v => v.paused && !('scrub' in v.dataset); // Films that follow the scroll are always paused. Their page releases them.
  const eye = new IntersectionObserver(list => { for (const { target: v, isIntersecting: on } of list) { if (on) seen.add(v); else if (seen.delete(v) && free(v)) drop(v); } });
  for (const v of all()) eye.observe(v);
  document.addEventListener('pause', e => { const v = e.target; if (!seen.has(v) && free(v)) setTimeout(() => { if (v.paused && !seen.has(v)) drop(v); }); }, true);
  document.addEventListener('play', e => { for (const v of all()) if (v !== e.target && !v.film && free(v)) drop(v); }, true);
  // The next page goes first: no new pieces once a link is followed. A download or mail link leaves the page open, so carry on after a while.
  const resume = () => { clearTimeout(leaving); leaving = 0; for (const v of all().concat([...document.querySelectorAll('.motion-video')])) if (v.film && !store.get(v.film)?.src && !queue.includes(v.film)) queue.push(v.film); pump(); };
  addEventListener('beforeunload', () => { clearTimeout(leaving); leaving = setTimeout(resume, 4000); });
  addEventListener('pageshow', resume);
  addEventListener('pagehide', () => { queue = []; for (const v of all()) { v.pause(); drop(v); } tidy(0); });
  return { open, close };
})();
