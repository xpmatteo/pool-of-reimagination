import { expect, it } from 'vitest'
import { causeway, start } from './floor'
import { automap } from './automap'

it('records the gate and keeps the side lane hidden through turns and revisits', () => {
  const map = automap(causeway)
  map.visit(start)
  const threshold = causeway.act(start, 'forward')
  map.visit(threshold).note = 'Salt'
  const east = causeway.act(threshold, 'right')
  map.visit(east)
  map.visit(start)
  expect(map.visit(threshold).note).toBe('Salt')
  map.visit(east).note = 'New'
  expect(map.visit(threshold).note).toBe('New')
  expect(automap(causeway).visit(threshold).note).toBe('')
  map.visit(threshold).note = ''
  expect(map.squares()).toMatchObject([
    { exits: [{ facing: 'North', kind: 'gate' }] },
    { note: '', exits: [{ facing: 'South', kind: 'gate' }] },
  ])
  map.visit(causeway.act(east, 'forward'))
  expect(map.squares()[1].exits).toContainEqual({ facing: 'East', kind: 'open' })
  expect(map.squares()).toHaveLength(3)
})
