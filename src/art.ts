import type { Facing } from './facing'
import { pixels } from './pixels'

const ink = '#291d30',
  shade = '#413e60',
  clay = '#c45d38',
  cream = '#ffe5b8'
const blue = '#304e81',
  gold = '#eba653',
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

export function paint(canvas: HTMLCanvasElement, facing: Facing) {
  const brush = pixels(canvas)
  const { box, oval, line, poly, pick, flecks } = brush
  const west = facing === 'West',
    south = facing === 'South'
  const light = south ? 1 : -1
  const horizon = 110

  function coast() {
    const sky = west
      ? ['#327e94', '#63acb3', '#ffc98c', '#ffe6a5']
      : ['#007f93', '#0697a6', '#48b9bd', '#9addcf']
    for (let y = 0; y < 110; y += 4) {
      const t = (y / 110) * 3,
        i = Math.floor(t)
      const rgb = [1, 3, 5].map((k) => {
        const channel = (c: string) => parseInt(c.slice(k, k + 2), 16)
        return Math.round(channel(sky[i]) * (1 - t + i) + channel(sky[i + 1]) * (t - i))
      })
      box('rgb(' + rgb.join(',') + ')', 0, y, 360, 4)
    }
    const offset = { North: 0, East: 34, South: -20, West: 55 }[facing]
    if (west) {
      oval('#ffdc94', 207, 70, 30)
      oval(white, 207, 70, 24)
    }
    for (const [start, y] of [
      [22, 15],
      [73, 36],
      [260, 24],
      [306, 53],
      [8, 60],
      [132, 49],
    ]) {
      const x = start + offset
      for (let i = 0; i < 18; i++) {
        const u = x + pick(48),
          h = 1 + pick(4) + Math.max(0, 7 - Math.abs(u - x - 20))
        box(i % 3 ? cream : white, u, y - h, 4 + pick(9), h)
      }
      box('#9dd4cf', x - 4, y, 57, 2)
    }
    for (let x = 0; x < 360; x += 2) {
      const y = 93 + Math.sin(x * 0.058) * 8 + Math.cos(x * 0.17) * 3 + pick(3)
      box('#687596', x, y, 2, 112 - y)
      box('#e8b698', x, y, 2, pick(7))
      box('#44577a', x, 104 + pick(6), 2, 7)
    }
    box('#126885', 0, horizon, 360, 78)
    for (let i = 0; i < 600; i++) {
      const x = pick(360),
        y = horizon + pick(70)
      box(
        west && Math.abs(x - 202) < pick(52) ? '#ffda8b' : ['#429ca6', '#144d72', '#87d5cc'][pick(3)],
        x,
        y,
        2 + pick(14),
        1 + pick(2),
      )
    }
    for (const [start, y] of [
      [62, 23],
      [80, 31],
      [93, 18],
      [269, 44],
      [284, 37],
    ]) {
      const x = start - offset
      line(ink, x - 6, y - 3, x, y, 2)
      line(ink, x, y + 1, x + 5, y - 3)
      box(white, x, y + 1, 3, 1)
    }
  }

  function paving() {
    box('#aa7260', 0, 175, 360, 73)
    let top = 175
    for (const bottom of [180, 187, 196, 209, 226, 249]) {
      const scale = (bottom - horizon) / (top - horizon)
      for (let x = 180; x < 430; x += Math.round((top - horizon) * 0.61)) {
        for (const s of [-1, 1]) {
          const a = 180 + s * (x - 180),
            b = a + s * Math.round((top - horizon) * 0.61)
          const u = 180 + (a - 180) * scale,
            v = 180 + (b - 180) * scale
          poly(
            ['#efbc8b', '#e6ac81', '#f6cc99', '#d69875'][pick(4)],
            a + s,
            top,
            b,
            top,
            v,
            bottom - 1,
            u + s,
            bottom - 1,
          )
          line(cream, a + s * 2, top, b - s * 2, top)
          line('#ffe1ac', a + s, top, u + s, bottom - 2)
        }
      }
      top = bottom
    }
    flecks(0, 176, 360, 72, 920)
    const shadow = '#30294e99'
    if (west) poly(shadow, 0, 175, 360, 175, 360, 248, 275, 248, 250, 214, 105, 214, 70, 248, 0, 248)
    else if (facing === 'East') poly(shadow, 0, 175, 360, 175, 360, 213, 289, 198, 45, 198, 0, 215)
    else {
      const x = south ? 360 : 0,
        s = -light
      poly(shadow, x, 177, x + s * 75, 177, x + s * 134, 248, x, 248)
      for (const i of [1, 3, 4, 7]) {
        const a = x + s * (72 + i * 5),
          b = x + s * (130 + i * 12)
        poly(shadow, a, 183, a + s * 3, 183, b + s * 7, 248, b, 248)
      }
      poly(shadow, 360 - x, 179, 360 - x - s * 63, 179, 360 - x - s * 25, 248, 360 - x, 248)
    }
  }

  function wall(x: number, y: number, w: number, h: number, color = cream) {
    box(color, x, y, w, h)
    box(white, x, y, w, 2)
    flecks(x, y, w, h, (w * h) / 56)
    box('#74333955', x, y + h - 14, w, 14)
    for (let i = 0; i < w; i += 2) {
      const level = y + h - 17 + Math.sin(i * 0.18) * 2 + pick(4)
      box('#ffefd4ad', x + i, level, 2, 1 + pick(4))
    }
  }

  function frieze(x: number, y: number, count: number) {
    box(cream, x, y, 18 * count, 18)
    box(blue, x, y + 2, 18 * count, 14)
    waves(brush, x, y + 4, count, cream)
  }

  function jar(x: number, base: number, r: number) {
    const y = base - r * 3
    oval('#2c1e39a8', x - light * r * 0.6, base, r * 1.35, r * 0.26)
    for (const s of [-1, 1]) {
      oval(rust, x + s * r * 0.55, y + r * 0.48, r * 0.36, r * 0.49)
      oval(ink, x + s * r * 0.55, y + r * 0.48, r * 0.22, r * 0.34)
    }
    for (let i = 0; i < 3 * r; i++) {
      const t = i / r
      const w = Math.round(
        r * (t < 0.45 ? 0.39 : t < 1 ? 0.39 + (t - 0.45) * 1.1 : 1 - ((t - 1) / 2) ** 1.55 * 0.55),
      )
      const band = (t > 1 && t < 1.6) || (t > 0.82 && t < 0.91)
      box(band ? ink : '#672937', x - w, y + i, 2 * w + 1, 1)
      box(band ? blue : clay, x - w * 0.8 + light * w * 0.16, y + i, w * 1.6, 1)
      box(band ? '#6387a4' : '#ec8c48', x + light * w * 0.59 - w * 0.19, y + i, w * 0.38, 1)
      if (t > 1.17 && t < 1.4) box(gold, x - w, y + i, 2 * w, 1)
    }
    flecks(x - r * 0.5, y + r, r, 1.35 * r, r * 2)
    oval(gold, x, y, r * 0.58, r * 0.17)
    oval(ink, x, y, r * 0.43, r * 0.09)
  }

  function vine(x: number, y: number, length: number) {
    for (let i = 0; i < length; i++) {
      const u = x + pick(18) - 9,
        v = y + pick(length - i) + i * 0.5
      box('#392c37', u, v, 6, 6)
      box(['#6c7338', '#9da543', '#384e37'][pick(3)], u + light, v - 2, 5, 5)
      box('#d7ba56', u + light, v - 2, 3, 1)
      if (!pick(4)) {
        box('#9e2741', u, v, 4, 5)
        box('#ff6556', u - 1, v - 1, 4, 3)
        box(cream, u, v, 1, 1)
      }
    }
  }

  function post(x: number, y: number, h: number) {
    box(ink, x, y, 8, h)
    box('#794332', x + 1, y, 5, h)
    box('#bd7040', x + 1, y, 2, h)
    flecks(x, y, 7, h, 40)
    for (let i = 0; i < 3; i++) box(gold, x - 1, y + 6 + i * 3, 9, 2)
  }

  function reeds(x: number, y: number, w: number, depth: number) {
    poly(ink, x, y, x + w, y, x + w + 20, y + depth, x - 20, y + depth)
    for (let i = 0; i < w; i += 2) {
      const u = x + i,
        v = u - 20 + (40 * i) / w
      line(['#92502c', '#d69243', '#663627', '#ffcd72'][pick(4)], u, y + pick(3), v, y + depth + pick(6), 2)
      line('#ffdf86', u, y + 2, u + (v - u) * 0.3, y + depth * 0.3)
    }
    for (const t of [0.38, 0.82]) {
      box('#5d3228', x - 20 * t, y + depth * t, w + 40 * t, 3)
      box('#edaa52', x - 20 * t, y + depth * t, w + 40 * t, 1)
    }
  }

  function gate() {
    wall(0, 123, 360, 54)
    wall(110, 15, 168, 164, '#c55939')
    for (let y = 18; y < 178; y += 14) {
      box('#792f3066', 110, y, 168, 1)
      for (let x = 112 + (y % 28); x < 276; x += 32) box('#792f3088', x, y, 1, 14)
    }
    for (let x = 114; x < 278; x += 30) {
      poly('#68243199', x, 13, x + 9, 13, x + 20, 29, x + 9, 29)
      box(rust, x, 9, 11, 10)
      box('#f4854b', x, 8, 9, 8)
      box(gold, x, 8, 9, 2)
    }
    frieze(122, 33, 8)
    frieze(113, 124, 9)
    box(rust, 135, 58, 118, 121)
    box(ink, 139, 61, 110, 118)
    box('#855137', 143, 64, 104, 114)
    for (let i = 0; i < 720; i++) {
      box(
        ['#276461', '#36847c', '#b57943', '#4e5143', '#69a18a'][pick(5)],
        144 + pick(99),
        65 + pick(106),
        1 + pick(4),
        2 + pick(6),
      )
    }
    flecks(144, 65, 101, 110, 490)
    for (let x = 144; x < 246; x += 2) box('#ffedc784', x, 80 + pick(4), 2, pick(6))
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8,
        x = Math.cos(a),
        y = Math.sin(a)
      for (const s of [-1, 1])
        poly(
          s === 1 ? gold : '#a0582b',
          195 + 21 * x,
          110 + 21 * y,
          195 + 45 * x,
          110 + 45 * y,
          195 + 25 * x - 5 * s * y,
          110 + 25 * y + 5 * s * x,
        )
    }
    for (const r of [28, 22, 14]) {
      oval('#47292a', 196, 112, r + 1)
      oval('#9b532c', 195, 110, r)
      oval('#ffda79', 194, 109, r - 1)
      oval(r === 14 ? '#e39135' : '#557063', 195, 110, r - 3)
    }
    oval(gold, 192, 107, 7)
    oval(cream, 189, 104, 3)
    box(ink, 193, 63, 3, 115)
    box(gold, 196, 64, 1, 113)
    for (const x of [147, 241, 188, 201]) {
      for (let y = 69; y <= 174; y += 13) {
        if (y > 75 && y < 167 && (x === 188 || x === 201)) continue
        oval(ink, x + 1, y + 1, 3)
        oval(gold, x, y, 2)
        box(white, x - 1, y - 1, 2, 1)
      }
    }
    for (const x of [174, 215]) {
      oval(ink, x + 1, 153, 9)
      oval(gold, x, 151, 7)
      oval(ink, x, 151, 5)
      oval('#ae592c', x, 144, 4)
      oval('#ffd275', x - 1, 143, 3)
      box(white, x - 2, 141, 2, 2)
    }
    poly('#a58a89', 0, 39, 76, 101, 76, 182, 0, 226)
    flecks(0, 104, 73, 78, 160)
    poly(rust, 28, 106, 52, 115, 52, 143, 28, 140)
    poly(ink, 31, 110, 48, 116, 48, 140, 31, 137)
    for (let i = 0; i < 5; i++) line('#ffcf89', 15, 95 + i * 7, 27, 112 + i * 7, 1)
    poly(cream, 278, 86, 360, 15, 360, 221, 278, 182)
    flecks(281, 86, 79, 98, 165)
    poly(ink, 318, 94, 351, 72, 351, 214, 318, 199)
    for (let i = 0; i < 10; i++) {
      const y = 95 - i * 2
      box(i % 2 ? '#f5bc76' : white, 317 + i * 4, y, 4, 46)
      box(blue, 317 + i * 4, y + 34, 4, 5)
    }
    line('#d08854', 315, 92, 357, 70, 3)
    line('#92533c', 317, 148, 317, 197, 3)
    line('#784034', 349, 133, 349, 212, 3)
    poly('#ecad77', 309, 202, 350, 219, 360, 219, 319, 197)
    line(white, 310, 202, 350, 219, 2)
    vine(315, 57, 38)
    vine(301, 67, 48)
    post(69, 89, 118)
    post(6, 89, 144)
    reeds(-5, 58, 70, 34)
    jar(43, 209, 17)
    jar(84, 193, 10)
    jar(300, 192, 12)
  }

  function workshop() {
    wall(0, 91, 360, 90)
    wall(43, 35, 274, 147, '#dc8853')
    box('#5f3038', 61, 75, 238, 106)
    box(ink, 113, 80, 74, 101)
    for (const x of [66, 196]) {
      for (const y of [114, 147]) {
        box(ink, x - 3, y, 48, 6)
        box('#af613a', x - 3, y, 48, 2)
        for (let i = 0; i < 3; i++) jar(x + 6 + 14 * i, y - 1, 5 + pick(3))
      }
    }
    wall(0, 153, 105, 38, '#e1a574')
    wall(235, 152, 125, 39, '#e1a574')
    for (const x of [42, 278]) post(x, 72, 133)
    reeds(40, 40, 246, 41)
    for (let i = 0; i < 8; i++) {
      const x = 77 + 4 * i
      box(i % 3 ? '#e7aa65' : blue, x, 81, 4, 41 - (i % 3))
    }
    vine(320, 82, 43)
    jar(23, 151, 12)
    jar(69, 151, 9)
    jar(261, 151, 13)
    jar(302, 152, 17)
    jar(332, 202, 15)
    jar(286, 216, 23)
    jar(241, 211, 12)
    jar(55, 225, 21)
    oval('#32233c97', 148, 206, 62, 11)
    // Foot wheel, spindle, throwing surface and unfinished clay.
    for (const y of [197, 161]) {
      box('#71372c', 139, y, 18, 16)
      oval(ink, 148, y + 6, 44, 10)
      oval('#965132', 148, y + 3, 44, 10)
      oval('#ffc675', 148, y, 44, 10)
      oval('#ba6d43', 148, y, 39, 8)
      oval('#83452f', 148, y, 31, 6)
      box('#6d3928', 140, 165, 16, 30)
      box('#b07642', 141, 170, 4, 23)
    }
    oval('#943925', 148, 151, 17, 11)
    box('#cf6030', 135, 140, 26, 14)
    oval('#ef8641', 148, 139, 16, 4)
    oval('#602832', 148, 139, 12, 2)
    box('#ffb655', 137, 144, 4, 9)
  }

  function shrine() {
    wall(0, 117, 360, 63)
    wall(83, 38, 194, 142, '#dd875b')
    box('#8f4038', 103, 57, 154, 121)
    box(shade, 125, 61, 110, 116)
    box('#17253f', 138, 68, 84, 108)
    for (let i = 0; i < 42; i++) box(gold, 142 + pick(77), 73 + pick(48), 1, 2)
    oval(gold, 180, 94, 21)
    oval('#17253f', 180, 86, 18)
    poly(cream, 180, 74, 183, 85, 191, 89, 183, 91, 180, 101, 177, 91, 169, 89, 177, 85)
    for (const x of [87, 272]) {
      box(rust, x - 15, 44, 30, 134)
      box(clay, x - 9, 44, 23, 134)
      box('#f99e58', x + 6, 44, 6, 134)
      for (const y of [55, 124, 152]) {
        box(cream, x - 16, y, 33, 13)
        box(blue, x - 16, y + 2, 33, 9)
        for (let i = -12; i < 16; i += 8)
          poly(gold, x + i, y + 2, x + i + 4, y + 6, x + i, y + 11, x + i - 4, y + 6)
      }
      for (const y of [43, 166]) {
        box(rust, x - 21, y, 42, 13)
        box('#fac58a', x - 14, y, 35, 9)
        box(white, x - 21, y, 42, 2)
      }
    }
    wall(54, 24, 252, 22, clay)
    frieze(54, 26, 14)
    vine(56, 34, 41)
    vine(298, 33, 51)
    for (const x of [14, 330]) {
      wall(x - 20, 83, 56, 100, '#d78b63')
      vine(x, 80, 64)
      jar(x, 200, 15)
    }
    poly('#302642aa', 129, 181, 210, 182, 199, 208, 46, 208)
    wall(111, 185, 138, 16, '#e6a478')
    wall(125, 149, 110, 37, '#efc18f')
    box('#985452', 125, 149, 110, 8)
    box('#99584e', 125, 155, 15, 31)
    wall(109, 139, 142, 13)
    box(blue, 164, 146, 32, 49)
    for (const x of [166, 192]) box(gold, x, 146, 2, 48)
    waves(brush, 171, 179, 1, gold)
    poly('#814333', 141, 124, 219, 124, 201, 142, 159, 142)
    poly(gold, 155, 125, 218, 125, 201, 141, 176, 141)
    oval('#ffce72', 180, 124, 39, 8)
    oval('#874933', 180, 124, 35, 6)
    oval('#26949c', 180, 125, 33, 5)
    oval('#85d9cb', 187, 124, 22, 3)
    box(white, 187, 123, 17, 1)
    box(white, 174, 125, 9, 1)
    for (const x of [122, 238]) {
      oval(rust, x, 137, 9, 4)
      poly('#ff8737', x - 5, 134, x + 2, 115, x + 5, 134)
      oval(white, x, 131, 2, 5)
    }
  }

  function drownedRoofs() {
    for (const [x, y, w] of [
      [5, 114, 42],
      [87, 119, 30],
      [285, 116, 43],
      [243, 127, 33],
      [116, 133, 44],
      [22, 136, 68],
      [281, 144, 78],
    ]) {
      const h = w * 0.34
      box('#704556', x, y, w, h)
      box('#c97753', x + w * 0.7, y, w * 0.3, h)
      box(ink, x + w * 0.25, y + 4, w * 0.18, h - 4)
      box(ink, x + w * 0.52, y + 4, w * 0.1, h - 6)
      poly('#763039', x - 5, y + 2, x + w * 0.21, y - h, x + w * 0.82, y - h, x + w + 5, y + 2)
      poly('#da6340', x + w * 0.21, y - h, x + w * 0.82, y - h, x + w + 5, y, x + w * 0.45, y)
      line('#ffb054', x + w * 0.21, y - h, x + w * 0.82, y - h, 2)
      for (let i = 0; i < w * 0.5; i += 4)
        line('#f19852', x + w * 0.26 + i, y - h + 2, x + w * 0.46 + i, y - 1)
      for (let i = 0; i < 9; i++) {
        const u = x + pick(w),
          v = y + h + pick(14)
        box('#442e4d99', u, v, 8, 2)
        box('#ade1c9', u - 2, y + h + pick(4), 9, 1)
      }
    }
    for (const [x, y] of [
      [61, 157],
      [232, 147],
      [170, 128],
    ]) {
      poly('#713143', x, y, x + 12, y - 10, x + 38, y - 10, x + 47, y)
      poly('#da7051', x + 12, y - 10, x + 38, y - 10, x + 47, y, x + 21, y)
      box('#87d5cc', x - 3, y, 53, 1)
      box('#ffc989', x + 13, y - 10, 26, 1)
    }
    // Sunlit capstones step down into the breach.
    for (const [x, y, w] of [
      [0, 132, 51],
      [51, 147, 32],
      [83, 158, 39],
      [122, 168, 33],
      [155, 171, 74],
      [229, 165, 33],
      [262, 153, 48],
      [310, 131, 50],
    ]) {
      wall(x, y, w, 195 - y, '#855058')
      box('#492e44', x, y, 3, 195 - y)
      box('#be7051', x - 1, y, w + 1, 7)
      box('#ffcc81', x - 1, y, w, 3)
      flecks(x, y, w, 6, 15)
    }
    vine(21, 129, 43)
    vine(341, 128, 47)
    jar(325, 209, 15)
    jar(38, 220, 19)
  }

  coast()
  paving()
  const views = { North: gate, East: workshop, South: shrine, West: drownedRoofs }
  views[facing]()
}
