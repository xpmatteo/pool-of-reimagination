// Scan-convert the shapes to whole pixels so sloping edges stay sharp.
export function pixels(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!
  const round = Math.round
  function box(color: string, x: number, y: number, w: number, h: number) {
    ctx.fillStyle = color
    ctx.fillRect(round(x), round(y), round(w), round(h))
  }
  function oval(color: string, x: number, y: number, rx: number, ry = rx) {
    for (let i = -Math.floor(ry); i <= ry; i++) {
      const w = Math.floor(rx * Math.sqrt(1 - (i / ry) ** 2))
      box(color, x - w, y + i, 2 * w + 1, 1)
    }
  }
  function line(color: string, x: number, y: number, u: number, v: number, size = 1) {
    const n = Math.ceil(Math.max(1, Math.abs(u - x), Math.abs(v - y)))
    for (let i = 0; i <= n; i++) box(color, x + ((u - x) * i) / n, y + ((v - y) * i) / n, size, size)
  }
  function poly(color: string, ...points: number[]) {
    const ys = points.filter((_, i) => i % 2)
    const bottom = Math.max(...ys)
    for (let y = Math.ceil(Math.min(...ys)); y < bottom; y++) {
      const cuts: number[] = []
      for (let i = 0; i < points.length; i += 2) {
        const j = (i + 2) % points.length
        const a = points[i + 1],
          b = points[j + 1]
        if (a <= y !== b <= y) cuts.push(round(points[i] + ((points[j] - points[i]) * (y - a)) / (b - a)))
      }
      cuts.sort((a, b) => a - b)
      for (let i = 0; i < cuts.length; i += 2) box(color, cuts[i], y, cuts[i + 1] - cuts[i], 1)
    }
  }
  // Local seed keeps decorative chips identical on each repaint.
  let seed = 43
  function pick(limit: number) {
    seed = (seed * 16807) % 2147483647
    return Math.floor((seed / 2147483647) * limit)
  }
  function flecks(x: number, y: number, w: number, h: number, count: number) {
    for (let i = 0; i < count; i++)
      box(pick(2) ? '#ffecb932' : '#36193329', x + pick(w), y + pick(h), 1 + pick(4), 1 + pick(2))
  }
  return { box, oval, line, poly, pick, flecks }
}
