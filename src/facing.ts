export const directions = ['North', 'East', 'South', 'West'] as const
export type Facing = (typeof directions)[number]
export type Turn = 'left' | 'right'

export function turn(facing: Facing, direction: Turn): Facing {
  const step = direction === 'right' ? 1 : -1
  return directions[(directions.indexOf(facing) + step + directions.length) % directions.length]
}
