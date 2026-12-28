import { directions } from './facing'
import type { causeway, Player, Position } from './floor'

const key = ({ x, y }: Position) => x + ',' + y

// Each floor keeps its own notebook. Only connect visited squares.
export function automap(floor: typeof causeway) {
  const visited = new Map<string, { x: number; y: number; tile: string; note: string }>()
  function visit(player: Player) {
    const id = key(player)
    if (!visited.has(id)) {
      const { x, y } = player
      visited.set(id, { x, y, tile: floor.sight(player)[0].tile, note: '' })
    }
    return visited.get(id)!
  }
  function squares() {
    return Array.from(visited.values(), square => {
      const exits = directions.flatMap(facing => {
        const from = { x: square.x, y: square.y, facing }
        const to = floor.act(from, 'forward')
        if (to === from || !visited.has(key(to))) return []
        return [{ facing, kind: floor.sight(from)[0].ahead }]
      })
      return { ...square, exits }
    })
  }
  return { visit, squares }
}
