export const maxSeed = 2147483646

export function dice(seed: number) {
  if (!Number.isInteger(seed) || seed < 1 || seed > maxSeed) throw RangeError('Invalid seed')
  let state = seed
  return (sides: 6 | 100) => {
    do {
      state = (state * 16807) % (maxSeed + 1)
    } while (sides === 100 && state > 2147483600)
    return 1 + state % sides
  }
}

type Roll = ReturnType<typeof dice>

export function check(roll: Roll, skill: string, target: number) {
  if (!skill.trim() || !Number.isInteger(target) || target < 0 || target > 100)
    throw RangeError('Invalid skill or target')
  const result = roll(100)
  const outcome = result <= target && result !== 100 ? 'Success' : 'Failure'
  return { skill, target, roll: result, outcome }
}

const names = ['Taru', 'Iska', 'Neri', 'Belan', 'Ossa', 'Ketu']
const traits = ['STR', 'CON', 'SIZ', 'INT', 'POW', 'DEX', 'CHA'] as const
const skills = { Search: 45, Swim: 30, Bargain: 25 }

function adventurer(roll: Roll, id: number) {
  const stats = traits.map(trait => {
    const bonus = trait === 'INT' ? 6 : 0
    const faces = Array.from({ length: trait === 'INT' ? 3 : 4 }, () => roll(6))
    const lowest = Math.min(...faces)
    const dropped = faces.indexOf(lowest)
    const total = faces.reduce((sum, face) => sum + face, bonus) - lowest
    return { trait, faces, dropped, bonus, total }
  })
  const [, con, siz, , pow] = stats
  return {
    id, name: names[id], stats, hp: Math.ceil((con.total + siz.total) / 2),
    power: pow.total, skills, kit: ['Bronze knife', 'flax rope', 'clay flask'],
    checks: [] as ReturnType<typeof check>[],
  }
}

export type Member = ReturnType<typeof adventurer>

export function party(seed: number, count: 1 | 6) {
  const roll = dice(seed)
  const members: Member[] = []
  function recruit() {
    if (members.length === 6) throw RangeError('Party full')
    const person = adventurer(roll, members.length)
    members.push(person)
    return person
  }
  for (let i = 0; i < count; i++) recruit()
  function move(person: Member, delta: -1 | 1) {
    const from = members.indexOf(person)
    const to = from + delta
    if (from < 0 || !members[to]) return
    members.splice(from, 1)
    members.splice(to, 0, person)
  }
  function testSkill(person: Member, skill: keyof typeof skills) {
    const event = check(roll, skill, person.skills[skill])
    person.checks.push(event)
    return event
  }
  return { seed, members, recruit, move, testSkill }
}
