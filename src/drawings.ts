import type { Paint } from './motion/canvas'

export const draws = import.meta.glob<{ paint: Paint; fragment?: string }>('./effects/*.ts')
