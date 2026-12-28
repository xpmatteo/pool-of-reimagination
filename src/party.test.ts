import { expect, it, vi } from 'vitest'
import { check, dice, party } from './party'

it('resolves percentile boundaries including automatic failure on 100', () => {
  for (const [target, last] of [[0, 0], [1, 1], [45, 45], [99, 99], [100, 99]]) {
    for (const n of [1, 2, 44, 45, 46, 98, 99, 100])
      expect(check(() => n, 'Search', target).outcome).toBe(n <= last ? 'Success' : 'Failure')
  }
})

it('rejects invalid input without advancing and replays the ledger', () => {
  for (const seed of [0, -1, 2147483647, 1.5, NaN]) expect(() => dice(seed)).toThrow()
  const roll = vi.fn(dice(48))
  for (const target of [-1, 101, 2.5, NaN]) expect(() => check(roll, 'Search', target)).toThrow()
  expect(() => check(roll, ' ', 45)).toThrow()
  expect(roll).not.toHaveBeenCalled()
  expect(check(roll, 'Search', 45)).toEqual({ skill: 'Search', target: 45, roll: 37, outcome: 'Success' })
  expect(check(roll, 'Search', 45).roll).toBe(71)
})

it('keeps the first weak roll and uses identical dice for individual recruits', () => {
  const group = party(48, 6)
  const singles = party(48, 1)
  const first = singles.members[0]
  expect(first).toMatchObject({ hp: 16, power: 16 })
  expect(first.stats).toEqual([
    { trait: 'STR', total: 5 },
    { trait: 'CON', total: 16 },
    { trait: 'SIZ', total: 16 },
    { trait: 'INT', total: 16 },
    { trait: 'POW', total: 16 },
    { trait: 'DEX', total: 14 },
    { trait: 'CHA', total: 14 },
  ])
  const replay = dice(48)
  for (const member of group.members) {
    for (const { trait, total } of member.stats) {
      const boosted = trait === 'SIZ' || trait === 'INT'
      const rolls = Array.from({ length: boosted ? 3 : 4 }, () => replay(6))
      const kept = rolls.sort((a, b) => a - b).slice(1)
      expect(total).toBe(kept.reduce((a, b) => a + b) + (boosted ? 6 : 0))
    }
  }
  for (let i = 1; i < 6; i++) singles.recruit()
  expect(singles.members).toEqual(group.members)
  expect(() => singles.recruit()).toThrow()
})

it('replays all sheets and ordered checks across changes of name and position', () => {
  function run(edit: boolean) {
    const group = party(87, 6)
    const [a, b] = group.members
    const first = group.testSkill(a, 'Search')
    if (edit) {
      a.name = 'Ana'
      group.move(a, 1)
      expect(group.members[1]).toBe(a)
    }
    const events = [first, group.testSkill(b, 'Swim'), group.testSkill(a, 'Bargain')]
    return { events, sheets: group.members }
  }
  expect(run(true)).toEqual(run(true))
  expect(run(true).events).toEqual(run(false).events)
})

it('discards the high tail before reducing a percentile roll', () => {
  // The first state is 2147483646, above the ledger cutoff.
  expect(dice(739806647)(100)).toBe(41)
})
