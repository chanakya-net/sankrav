const header = document.querySelector('.mast')
const menu = header.querySelector('.menu')
const toggle = header.querySelector('.toggle')
toggle.hidden = false
function navigation(open) {
  toggle.setAttribute('aria-expanded', String(open))
  header.classList.toggle('expanded', open)
  if (!open) menu.open = false
}
toggle.addEventListener('click', () => navigation(!header.classList.contains('expanded')))
for (const event of ['click', 'focusin'])
  document.addEventListener(event, (e) => {
    if (!header.contains(e.target) || (event === 'click' && e.target.closest('a'))) navigation(false)
    else if (!menu.contains(e.target)) menu.open = false
  })
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return
  if (menu.open) {
    menu.open = false
    menu.querySelector('summary').focus()
  } else if (header.classList.contains('expanded')) {
    navigation(false)
    toggle.focus()
  }
})

for (const tour of document.querySelectorAll('.tour')) {
  const steps = [...tour.querySelectorAll('.step')]
  const controls = tour.querySelector('.controls')
  const next = controls.querySelector('.next')
  const prev = controls.querySelector('.prev')
  let index = 0
  function show(i) {
    index = i
    steps.forEach((step, j) => (step.hidden = j !== i))
    controls.querySelector('.count').textContent = `${i + 1} of ${steps.length}`
    next.firstChild.nodeValue = i === steps.length - 1 ? 'Restart ' : 'Next step '
    if (i === 0 && document.activeElement === prev) next.focus({ preventScroll: true })
    prev.disabled = i === 0
  }
  next.addEventListener('click', () => show((index + 1) % steps.length))
  prev.addEventListener('click', () => show(Math.max(index - 1, 0)))
  controls.hidden = false
}
const copy = document.querySelector('.copy')
if (navigator.clipboard) {
  copy.hidden = false
  copy.addEventListener('click', async () => {
    const result = document.querySelector('.result')
    try {
      await navigator.clipboard.writeText(document.querySelector('.email').textContent.trim())
      result.textContent = 'Address copied'
    } catch {
      result.textContent = 'Select the address above to copy it.'
    }
  })
}
