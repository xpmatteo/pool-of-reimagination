import { expect, it } from 'vitest'
import { directions, turn } from './facing'

it('wraps in both directions', () => {
  expect(directions.map((f) => turn(f, 'right'))).toEqual(['East', 'South', 'West', 'North'])
  expect(directions.map((f) => turn(f, 'left'))).toEqual(['West', 'North', 'East', 'South'])
})

for (const start of directions) {
  it(`returns to ${start} after inverse turns or a full rotation`, () => {
    for (const step of ['left', 'right'] as const) {
      let facing = turn(start, step)
      expect(turn(facing, step === 'left' ? 'right' : 'left')).toBe(start)
      for (let i = 1; i < 4; i++) facing = turn(facing, step)
      expect(facing).toBe(start)
    }
  })
}
