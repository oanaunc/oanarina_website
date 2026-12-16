// The gallery is independent of the scrolling header. No film preloads on entry.
(() => {
  const films = document.querySelectorAll('.vesper video');
  const posters = 'IntersectionObserver' in window && new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.poster = entry.target.dataset.poster;
      posters.unobserve(entry.target);
    }
  }, {rootMargin:'180px'});
  // Keep the game score clear when the player opens a new tab.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) for (const film of films) film.pause();
  });
  for (const film of films) {
    if (posters) posters.observe(film);
    else film.poster = film.dataset.poster;
    film.addEventListener('play', () => {
      for (const other of films) if (film !== other && !other.paused) other.pause();
    });
  }
})();
