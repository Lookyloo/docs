// Enhance the linked figures, leaving them readable in print and without JavaScript.
const gallery = document.querySelector('.screenshots')
if (gallery) {
  const figures = [...gallery.querySelectorAll('.imageblock')]
  const controls = document.createElement('div')
  controls.className = 'screenshot-controls'
  controls.setAttribute('role', 'group')
  controls.setAttribute('aria-label', 'Interface screenshots')

  const expand = document.createElement('a')
  expand.title = 'View full size'
  const buttons = figures.map((figure) => {
    const button = document.createElement('button')
    button.textContent = figure.querySelector('.title').textContent
    button.addEventListener('click', () => select(figure))
    controls.append(button)
    return button
  })

  function select (selected) {
    figures.forEach((figure, index) => {
      figure.hidden = figure !== selected
      buttons[index].setAttribute('aria-pressed', figure === selected)
    })
    expand.href = selected.querySelector('a').href
    expand.setAttribute('aria-label', 'View full size: ' + selected.querySelector('.title').textContent)
  }

  controls.append(expand)
  gallery.prepend(controls)
  select(figures[0])
}
