const viewer = document.querySelector('.viewer')
const slides = [...viewer.querySelectorAll('.slides img')]
const caption = viewer.querySelector('[aria-live]')
let current = 0
function selectScreen(index) {
  setZoom(false)
  current = (index + slides.length) % slides.length
  slides.forEach((slide, i) => slide.hidden = i !== current)
  caption.querySelector('strong').textContent = slides[current].dataset.label
  caption.querySelector('small').textContent = (current + 1) + ' of ' + slides.length
}
viewer.querySelector('.close').addEventListener('click', () => viewer.close())
viewer.querySelectorAll('[data-step]').forEach(button => {
  button.addEventListener('click', () => selectScreen(current + Number(button.dataset.step)))
})
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') selectScreen(current + 1)
  if (event.key === 'ArrowLeft') selectScreen(current - 1)
})
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close()
})
const zoom = viewer.querySelector('.zoom')
const canvas = viewer.querySelector('.slides')
function setZoom(on) {
  canvas.classList.toggle('enlarged', on)
  canvas.scrollTo(0, 0)
  zoom.textContent = on ? 'Fit screen' : 'Zoom in'
  zoom.setAttribute('aria-pressed', String(on))
}
zoom.addEventListener('click', () => setZoom(!canvas.classList.contains('enlarged')))
const stage = document.querySelector('.stage')
const frames = [...stage.querySelectorAll('.scene')]
const timeline = document.querySelector('.timeline')
const chapters = [...timeline.querySelectorAll('.chapter')]
const playback = timeline.querySelector('.playback')
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
let active = 0
let paused = reducedMotion.matches
let inView = true
let elapsed = 0
let startTime = 0
let timer
const duration = 6200
function sync() {
  clearTimeout(timer)
  if (startTime) elapsed += performance.now() - startTime
  startTime = 0
  const running = !paused && !document.hidden && inView && !viewer.open
  stage.parentElement.classList.toggle('playing', running)
  playback.setAttribute('aria-label', paused ? 'Play walkthrough' : 'Pause walkthrough')
  playback.classList.toggle('stopped', paused)
  if (running) {
    startTime = performance.now()
    timer = setTimeout(() => present(active + 1), Math.max(0, duration - elapsed))
  }
}
function present(index) {
  active = (index + frames.length) % frames.length
  frames.forEach((frame,i) => {
    frame.toggleAttribute('data-active', i === active)
    frame.inert = i !== active
    chapters[i].setAttribute('aria-pressed', String(i === active))
  })
  startTime = elapsed = 0
  sync()
}
timeline.style.setProperty('--duration', duration + 'ms')
timeline.hidden = false
chapters.forEach((button,i) => button.addEventListener('click', () => {
  paused = true
  present(i)
}))
playback.addEventListener('click', () => {
  paused = !paused
  sync()
})
document.addEventListener('visibilitychange', sync)
reducedMotion.addEventListener('change', () => {paused = reducedMotion.matches; sync()})
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting
  sync()
}).observe(stage)
let inspecting = false
stage.addEventListener('focusin', () => {
  if (!inspecting && stage.querySelector(':focus-visible')) {paused = true; sync()}
})
document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', event => {
  if (!viewer.showModal || (button.tagName === 'A' && (event.ctrlKey || event.metaKey || event.shiftKey))) return
  event.preventDefault()
  selectScreen(Number(button.dataset.open))
  inspecting = true
  viewer.showModal()
  sync()
}))
viewer.addEventListener('close', () => { inspecting = false; sync() })
sync()
