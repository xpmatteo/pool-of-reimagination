import { automap } from './automap'
import type { causeway, Player } from './floor'

export function mapPanel(floor: typeof causeway) {
  const map = automap(floor)
  const panel = document.querySelector<HTMLElement>('#map')!
  const chart = panel.querySelector<HTMLElement>('.chart')!
  const note = panel.querySelector<HTMLInputElement>('#note')!
  const toggle = document.querySelector<HTMLButtonElement>('#toggleMap')!
  const arrows = { North: '▲', East: '▶', South: '▼', West: '◀' }
  let player: Player
  let here: ReturnType<typeof map.visit>

  function draw() {
    if (panel.hidden) return
    const squares = map.squares()
    const left = Math.min(...squares.map(s => s.x))
    const top = Math.min(...squares.map(s => s.y))
    chart.replaceChildren()
    for (const square of squares) {
      const tile = document.createElement('div')
      tile.className = 'square'
      tile.style.gridArea = `${square.y - top + 1} / ${square.x - left + 1}`
      for (const { facing, kind } of square.exits) {
        const exit = document.createElement('i')
        exit.className = kind + ' ' + facing
        tile.append(exit)
      }
      if (square.tile === 'S') tile.append('▤')
      if (square.note) {
        tile.append('◆')
        tile.title = square.note
      }
      if (square.x === player.x && square.y === player.y) {
        tile.setAttribute('aria-current', 'location')
        tile.append(arrows[player.facing])
      }
      chart.append(tile)
    }
  }

  toggle.onclick = () => {
    panel.hidden = !panel.hidden
    toggle.setAttribute('aria-expanded', String(!panel.hidden))
    draw()
  }
  panel.querySelector<HTMLButtonElement>('#closeMap')!.onclick = () => toggle.click()
  note.oninput = () => {
    here.note = note.value
    draw()
  }
  panel.querySelector<HTMLButtonElement>('#erase')!.onclick = () => {
    here.note = note.value = ''
    draw()
  }
  return (position: Player) => {
    player = position
    here = map.visit(position)
    note.value = here.note
    draw()
  }
}
