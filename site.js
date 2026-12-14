const movie = document.querySelector('#movie')
const video = movie.querySelector('video')
const photo = document.querySelector('#photo')
const photos = [...document.querySelectorAll('.gallery a')]
let index = 0
function showImage(i) {
  index = (i + photos.length) % photos.length
  const selected = photos[index].querySelector('img')
  const image = photo.querySelector('img')
  image.src = selected.src
  image.alt = selected.alt
  photo.querySelector('span').textContent = selected.alt
}
function openViewer(link, dialog, render) {
  link.addEventListener('click', e => {
    if (!dialog.showModal || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    dialog.showModal()
    render()
  })
}
for (const viewer of [movie, photo]) {
  viewer.addEventListener('click', e => {
    if (e.target === viewer) viewer.close()
  })
}
openViewer(document.querySelector('.play'), movie, () => video.play().catch(() => {}))
movie.addEventListener('close', () => {
  video.pause()
  video.currentTime = 0
})
photos.forEach((link, i) => openViewer(link, photo, () => showImage(i)))
photo.querySelector('.bar button:first-child').onclick = () => showImage(index - 1)
photo.querySelector('.bar button:last-child').onclick = () => showImage(index + 1)
photo.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') showImage(index - 1)
  if (e.key === 'ArrowRight') showImage(index + 1)
})
// Let the itch.io trailer link open the player even when autoplay is blocked.
function linkedTrailer() {
  if (location.hash === '#trailer' && !movie.open && movie.showModal) {
    movie.showModal()
    video.play().catch(() => {})
  }
}
movie.addEventListener('close', () => {
  if (location.hash === '#trailer') history.replaceState(null, '', location.pathname)
})
window.addEventListener('hashchange', linkedTrailer)
linkedTrailer()
