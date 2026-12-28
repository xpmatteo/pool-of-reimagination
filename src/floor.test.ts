import { expect, it } from 'vitest'
import { causeway, loadFloor, start, type Action, type Player } from './floor'

const { act, sight } = causeway
const walk = (from: Player, ...actions: Action[]) => actions.reduce(act, from)

it('crosses the gate, passes the column and returns from the stair', () => {
  const threshold = act(start, 'forward')
  expect(threshold).toEqual({ x: 0, y: 2, facing: 'North' })
  expect(sight(threshold).map(c => c.tile)).toEqual(['.', 'C', '.'])
  const bend = walk(threshold, 'forward', 'forward')
  expect(act(bend, 'forward')).toBe(bend)
  const stair = walk(bend, 'right', 'forward', 'forward')
  expect(sight(stair)[0].tile).toBe('S')
  expect(act(stair, 'forward')).toBe(stair)
  const returnBend = walk(stair, 'right', 'right', 'forward', 'forward', 'left')
  expect(sight(returnBend).map(c => c.tile)).toEqual(['.', 'C', '.'])
  expect(walk(returnBend, 'forward', 'forward', 'forward', 'right', 'right')).toEqual(start)
  expect(act(threshold, 'back')).toEqual(start)
})

it('blocks either side of the partition and hides the column down the lane', () => {
  const west: Player = { x: 0, y: 1, facing: 'East' }
  const east: Player = { x: 1, y: 1, facing: 'West' }
  for (const p of [west, east]) {
    expect(act(p, 'forward')).toBe(p)
    expect(walk(p, 'left', 'left', 'back')).toMatchObject({ x: p.x, y: p.y })
  }
  expect(sight({ ...east, x: 2 }).map(c => c.tile)).toEqual(['.', '.'])
})

it('rejects edges outside the grid, into voids or defined twice', () => {
  expect(() => loadFloor(['.'], [[0, 0, 'North', 'open']])).toThrow('Invalid floor edge')
  expect(() => loadFloor(['. '], [[0, 0, 'East', 'gate']])).toThrow('Invalid floor edge')
  expect(() => loadFloor(['..'], [[0, 0, 'East', 'open'], [1, 0, 'West', 'gate']])).toThrow('Invalid floor edge')
})
