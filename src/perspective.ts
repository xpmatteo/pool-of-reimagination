import type { causeway } from './floor'
import type { Facing } from './facing'

type View = ReturnType<typeof causeway.sight>

// Project a square-wide lane about a fixed horizon. Draw the far end first,
// then the two side faces and landmarks from the farthest square back.
export function perspective(canvas: HTMLCanvasElement, atlas: HTMLImageElement,
  gate: HTMLImageElement, cells: View, facing: Facing) {
  canvas.width = 684
  canvas.height = 472
  const ctx = canvas.getContext('2d')!
  ctx.imageSmoothingEnabled = false
  ctx.drawImage(atlas, 45, 23, 684, 472, 0, 0, 684, 472)
  const center = 342
  const horizon = 210
  const scale = (distance: number) => 310 / distance
  const ground = (size: number) => horizon + 0.32 * size
  const end = cells.at(-1)!
  const width = scale(cells.length - 0.5)
  const height = width * 0.39
  ctx.drawImage(atlas, 800, 132, 704, 270, center - width / 2 - 1,
    ground(width) - height, width + 2, height)
  if (end.ahead === 'gate') {
    ctx.drawImage(gate, 555, 105, 584, 616, center - width * 0.29,
      ground(width) - width * 0.61, width * 0.58, width * 0.61)
  }

  for (let d = cells.length - 1; d >= 0; d--) {
    const cell = cells[d]
    for (const side of [-1, 1]) {
      if ((side < 0 ? cell.left : cell.right) !== 'wall') continue
      // Texture each vertical strip at its own depth along the side wall.
      for (let x = Math.floor(scale(d + 0.5) / 2); x < center; x++) {
        const distance = 310 / (2 * x)
        if (distance < d - 0.5) break
        const u = 0.5 + side * (d - distance)
        const h = 2 * x * 0.39
        ctx.drawImage(atlas, 800 + Math.round(704 * u), 132, 1, 270,
          center + (side < 0 ? -x - 1 : x), ground(2 * x) - h, 1, h)
      }
    }
    if (cell.tile === 'S' && facing === 'East') {
      const size = scale(d + 0.65)
      ctx.drawImage(atlas, 866, 531, 550, 455, center - size / 2,
        ground(width) - size * 0.81, size, size * 0.83)
    }
    if (cell.tile === 'C') {
      const size = scale(d + 0.55)
      const x = center + (facing === 'North' ? -1 : 1) * size * 0.28
      ctx.drawImage(atlas, 180, 539, 455, 460, x - size * 0.35,
        ground(size) - size * 0.66, size * 0.7, size * 0.71)
    }
  }
}
