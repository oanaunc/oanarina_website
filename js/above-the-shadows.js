;(() => {
  const panel = document.querySelector('.ats-main dialog')
  if (!panel?.showModal) return // Plain MP4 links also work without dialog support.
  const player = panel.querySelector('video')
  const films = [...document.querySelectorAll('.ats-film')]
  const next = panel.querySelector('.ats-next')
  const message = panel.querySelector('.ats-status')
  const retry = panel.querySelector('.ats-retry')
  let captionURL,
    timer,
    request = 0

  function status(text = '', canRetry = false) {
    clearTimeout(timer)
    message.textContent = text
    retry.hidden = !canRetry
  }
  function reset() {
    request++
    player.onplaying = player.onerror = player.onwaiting = null
    player.pause()
    player.removeAttribute('src')
    player.replaceChildren()
    player.load()
    if (captionURL) URL.revokeObjectURL(captionURL)
    captionURL = null
    status()
  }
  function show(link, start = 0) {
    reset()
    const token = request
    const small = link === films[0] && (matchMedia('(max-width: 900px), (pointer: coarse)').matches || navigator.connection?.saveData)
    const src = (small ? 'media/mobile-trailers/shadows.mp4' : link.href) + (start ? '#t=' + start : '')
    panel.querySelector('h3').textContent =
      link.dataset.title || link.querySelector('h3').textContent
    panel.querySelector('a').href = src
    player.poster = link.dataset.poster || link.querySelector('img').src
    if (!panel.open) panel.showModal()
    player.src = small ? Films.trailer(player, src) : src
    const captions = link.querySelector('template')
    if (captions) {
      // Some hosts serve .vtt as binary. Give WebKit typed, same-page captions.
      captionURL = URL.createObjectURL(
        new Blob([captions.content.textContent], { type: 'text/vtt' }),
      )
      const track = document.createElement('track')
      Object.assign(track, {
        kind: 'captions',
        srclang: 'en',
        label: 'English',
        src: captionURL,
        default: true,
      })
      player.append(track)
      track.track.mode = 'showing'
    }
    const waiting = () => {
      status('Loading scene…')
      timer = setTimeout(
        () =>
          status('Still loading. Try again or open the film directly.', true),
        10000,
      )
    }
    const failed = () =>
      status(
        'This scene couldn’t play. Try again or open the film directly.',
        true,
      )
    player.onplaying = () => status()
    player.onwaiting = waiting
    player.onerror = failed
    retry.onclick = () => show(link, start)
    waiting()
    player.play().catch((error) => {
      if (token !== request || error.name === 'AbortError') return
      if (error.name === 'NotAllowedError')
        status('Press play to start the scene.')
      else failed()
    })
    const following = films[films.indexOf(link) + 1]
    next.hidden = !following || !!following.closest('details:not([open])')
    next.onclick = () => show(following)
  }
  function bind(anchor, film, start) {
    anchor.addEventListener('click', (e) => {
      if (e.ctrlKey || e.shiftKey || e.metaKey || e.altKey) return
      e.preventDefault()
      show(film, start)
    })
  }
  films.forEach((film) => bind(film, film))
  bind(document.querySelector('.ats-watch'), films[0])
  const encounters = document.querySelector('.ats-dialogue .ats-film')
  document
    .querySelectorAll('.ats-chapters a')
    .forEach((a) => bind(a, encounters, Number(a.hash.slice(3))))
  const close = () => panel.close()
  panel.querySelector('button').onclick = close
  panel.onclick = (e) => {
    if (e.target === panel) close()
  }
  panel.onclose = () => {
    if (!panel.open) reset()
  }
  window.addEventListener('pagehide', () => {
    if (panel.open) close()
  })
})()
