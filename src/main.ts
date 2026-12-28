import '@fontsource/jersey-10/latin-400.css'
import './style.css'
import type { Facing } from './facing'
import { causeway, start } from './floor'
import { perspective } from './perspective'
import { listen } from './keyboard'
import { paint, ornament } from './art'
import { roster } from './roster'
import { mapPanel } from './mapPanel'

const observations = {
  North: 'Salt clings to the gates above your head.',
  East: 'A wet thumbprint marks the last jar.',
  South: 'Someone has left fresh water for the dead.',
  West: 'A bell sounds beyond the reef.',
}
const scene = document.querySelector<HTMLCanvasElement>('#scene')!
function render(blocked = false) {
  const { facing } = player
  const cells = causeway.sight(player)
  const here = cells[0]
  const courtyard = here.tile === 'L'
  const place = courtyard ? 'Lastshore · Courtyard'
    : here.tile === 'S' ? 'Watchtower · Stair' : 'Old Causeway'
  if (courtyard) paint(scene, paintings[facing])
  else perspective(scene, atlas, paintings.North, cells, facing)

  function observation() {
    if (blocked) return 'You cannot go that way.'
    if (courtyard) return observations[facing]
    if (here.tile === 'S' && facing === 'East') return 'The watchtower stair disappears into shadow.'
    if (here.tile === 'C') return 'Fresh rope fibres cling to the broken column.'
    if (cells.some(c => c.tile === 'C')) return 'A broken column stands beside the path.'
    if (cells.slice(1).some(c => c.tile === 'S')) return 'The watchtower stair lies ahead.'
    if (cells.at(-1)?.ahead === 'gate') return 'The bronze gates lead back to Lastshore.'
    if (here.ahead === 'wall') return 'Salt fills the cracks in the wall.'
    return 'The wind carries the smell of drying kelp.'
  }

  scene.setAttribute('aria-label', (courtyard ? 'Lastshore courtyard' : place) + ' facing ' + facing)
  document.querySelector('h1')!.textContent = place
  document.querySelector('strong')!.textContent = facing
  document.querySelector('p')!.textContent = observation()
}

function painting(src: string) {
  const image = new Image()
  image.src = src
  return image
}

const paintings: Record<Facing, HTMLImageElement> = {
  North: painting('/north.png'),
  East: painting('/east.png'),
  South: painting('/south.png'),
  West: painting('/west.png'),
}
const atlas = painting('/causeway.png')
await Promise.all([...Object.values(paintings), atlas, painting('/portraits.png')].map(image => image.decode()))

let player = start
ornament()
roster()
const visit = mapPanel(causeway)
visit(player)
render()
listen(action => {
  const previous = player
  player = causeway.act(player, action)
  visit(player)
  render(previous === player)
})
