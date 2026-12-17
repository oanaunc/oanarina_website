;(() => {
  const panel = document.querySelector('.ats-main dialog')
  if (!panel.showModal) return
  const player = panel.querySelector('video')
  const films = [...document.querySelectorAll('.ats-film')]
  const next = panel.querySelector('.ats-next')
  const reset = () => {
    player.pause()
    player.removeAttribute('src')
    player.replaceChildren()
    player.load()
  }
  function show(link) {
    reset()
    panel.querySelector('h3').textContent = link.querySelector('h3').textContent
    panel.querySelector('a').href = link.href
    player.poster = link.querySelector('img').src
    if (link.dataset.captions) {
      const track = document.createElement('track')
      Object.assign(track, {
        kind: 'captions',
        srclang: 'en',
        label: 'English',
        src: link.dataset.captions,
        default: true,
      })
      player.append(track)
    }
    player.src = link.href
    if (!panel.open) panel.showModal()
    player.play().catch(() => {}) // Native controls stay available if autoplay is blocked.
    const following = films[films.indexOf(link) + 1]
    next.hidden = !following || !!following.closest('details:not([open])')
    next.onclick = () => show(following)
  }
  films.forEach((link) =>
    link.addEventListener('click', (e) => {
      if (e.ctrlKey || e.shiftKey || e.metaKey || e.altKey) return
      e.preventDefault()
      show(link)
    }),
  )
  document.querySelector('.ats-watch').addEventListener('click', (e) => {
    if (e.ctrlKey || e.shiftKey || e.metaKey || e.altKey) return
    e.preventDefault()
    show(films[0])
  })
  const close = () => panel.close()
  panel.querySelector('button').onclick = close
  panel.onclick = (e) => {
    if (e.target === panel) close()
  }
  panel.onclose = reset
  window.addEventListener('pagehide', () => {
    if (panel.open) close()
  })
})()
