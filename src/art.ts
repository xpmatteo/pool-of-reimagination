import { pixels } from './pixels'

const gold = '#eba653',
  rust = '#7d3731',
  white = '#fff4d5'

function waves(canvas: ReturnType<typeof pixels>, x: number, y: number, count: number, color: string) {
  const { box, line } = canvas
  for (let i = 0; i < count; i++, x += 18) {
    line(color, x, y + 8, x + 8, y, 2)
    box(color, x + 8, y, 6, 2)
    box(color, x + 13, y + 1, 3, 4)
    box(color, x + 10, y + 4, 5, 2)
    line(color, x + 7, y + 3, x + 4, y + 8, 2)
    box(color, x, y + 8, 18, 2)
  }
}

export function ornament() {
  for (const trim of document.querySelectorAll<HTMLCanvasElement>('.trim'))
    waves(pixels(trim), 0, 2, 6, '#cf8744')
  const { oval, poly, box } = pixels(document.querySelector<HTMLCanvasElement>('#sun')!)
  const dark = '#052b30'
  for (const r of [36, 33, 23]) {
    oval('#986235', 48, 48, r)
    oval(dark, 48, 48, r - 1)
  }
  for (let i = 0; i < 32; i++) {
    const a = (i * Math.PI) / 16,
      x = Math.cos(a),
      y = Math.sin(a)
    box(gold, 47 + 29 * x, 47 + 29 * y, 2, 2)
    if (i % 2) continue
    const radius = i % 4 ? 21 : i % 8 ? 35 : 46
    const tip = [48 + radius * x, 48 + radius * y]
    for (const s of [-1, 1])
      poly(s === 1 ? '#b06332' : '#ffd17c', 48, 48, ...tip, 48 + 12 * x - 5 * y * s, 48 + 12 * y + 5 * x * s)
  }
  oval(dark, 48, 48, 13)
  oval(gold, 48, 48, 11)
  oval(rust, 48, 48, 9)
  oval('#36847c', 48, 48, 8)
  oval('#89d8ba', 46, 46, 5)
  box(white, 44, 43, 3, 2)
}

export function paint(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  canvas.width = image.naturalWidth
  canvas.height = image.naturalHeight
  canvas.getContext('2d')!.drawImage(image, 0, 0)
}
