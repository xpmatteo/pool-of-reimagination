import '@fontsource/jersey-10/latin-400.css'
import './style.css'
import { turn, type Facing } from './facing'
import { listen } from './keyboard'
import { paint, ornament } from './art'

const observations = {
  North: 'Salt clings to the gates above your head.',
  East: 'A wet thumbprint marks the last jar.',
  South: 'Someone has left fresh water for the dead.',
  West: 'A bell sounds beyond the reef.',
}
const scene = document.querySelector<HTMLCanvasElement>('#scene')!
function render(facing: Facing) {
  paint(scene, facing, north)
  scene.setAttribute('aria-label', `Lastshore courtyard facing ${facing}`)
  document.querySelector('strong')!.textContent = facing
  document.querySelector('p')!.textContent = observations[facing]
}

let facing: Facing = 'North'
const north = new Image()
north.src = '/north.png'
await north.decode()

ornament()
render(facing)
listen((step) => {
  facing = turn(facing, step)
  render(facing)
})
