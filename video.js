// Demos start only on request. Native controls also work without JavaScript.
const demos = document.querySelectorAll('video[data-demo]')
for (const video of demos) {
  video.addEventListener('play', () => {
    if (video.paused) return
    for (const other of demos) {
      if (other !== video) other.pause()
    }
  })

  // A failed source can leave the native controls unusable.
  const source = video.querySelector('source')
  const showPoster = () => {
    const image = new Image()
    image.src = video.poster
    image.alt = 'Preview image. Video unavailable. ' + video.getAttribute('aria-label')
    image.className = video.className
    video.replaceWith(image)
  }
  source.addEventListener('error', showPoster, { once: true })
  video.addEventListener('error', showPoster, { once: true })
}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting && document.pictureInPictureElement !== entry.target) {
        entry.target.pause()
      }
    }
  })
  demos.forEach(video => observer.observe(video))
}
