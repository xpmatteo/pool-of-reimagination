import { turn, type Facing, type Turn } from './facing'

export type Position = { x: number; y: number }
export type Player = Position & { facing: Facing }
export type Action = Turn | 'forward' | 'back'
type Edge = 'wall' | 'gate' | 'open'
type Passage = [number, number, Facing, 'gate' | 'open']
const offsets = { North: [0, -1], East: [1, 0], South: [0, 1], West: [-1, 0] }

function adjacent({ x, y }: Position, facing: Facing) {
  const [dx, dy] = offsets[facing]
  return { x: x + dx, y: y + dy }
}

function opposite(facing: Facing) {
  return turn(turn(facing, 'right'), 'right')
}

// Unlisted edges are solid. Each passage opens the same edge from both cells.
export function loadFloor(rows: readonly string[], passages: Passage[]) {
  const edges = new Map<string, Edge>()
  const key = ({ x, y }: Position, facing: Facing) => [x, y, facing].join(',')
  const tile = ({ x, y }: Position) => rows[y]?.[x]
  function inside(p: Position) {
    return Number.isInteger(p.x) && Number.isInteger(p.y) && tile(p) && tile(p) !== ' '
  }

  for (const [x, y, facing, kind] of passages) {
    const from = { x, y }
    const to = adjacent(from, facing)
    const forward = key(from, facing)
    if (!inside(from) || !inside(to) || edges.has(forward))
      throw new Error('Invalid floor edge: ' + forward)
    edges.set(forward, kind)
    edges.set(key(to, opposite(facing)), kind)
  }

  function edge(p: Position, facing: Facing): Edge {
    return edges.get(key(p, facing)) ?? 'wall'
  }

  function act(player: Player, action: Action): Player {
    if (action === 'left' || action === 'right')
      return { ...player, facing: turn(player.facing, action) }
    const direction = action === 'forward' ? player.facing : opposite(player.facing)
    if (edge(player, direction) === 'wall') return player
    return { ...adjacent(player, direction), facing: player.facing }
  }

  function sight(player: Player) {
    const { facing } = player
    const cells = []
    let p: Position = player
    for (;;) {
      const ahead = edge(p, facing)
      cells.push({
        tile: tile(p), ahead,
        left: edge(p, turn(facing, 'left')),
        right: edge(p, turn(facing, 'right')),
      })
      if (ahead !== 'open') return cells
      p = adjacent(p, facing)
    }
  }

  return { act, sight }
}

export const start: Player = { x: 0, y: 3, facing: 'North' }

// C = broken column, S = watchtower stair, L = Lastshore courtyard
export const causeway = loadFloor(['..S', 'C..', '...', 'L  '], [
  [0, 3, 'North', 'gate'],
  [0, 2, 'North', 'open'],
  [0, 1, 'North', 'open'],
  [0, 0, 'East', 'open'],
  [1, 0, 'East', 'open'],
  [0, 2, 'East', 'open'],
  [1, 2, 'East', 'open'],
  [2, 2, 'North', 'open'],
  [2, 1, 'West', 'open'],
  [1, 1, 'North', 'open'],
])
