import { dom } from './motion/dom'
import { canvas } from './motion/canvas'
import { webgl } from './motion/webgl'
import type { Build } from './motion/Player'
import type { Item } from './catalog'

const scenes = import.meta.glob<{ Scene: () => Node; css: string }>('./effects/*.tsx')
export async function buildFor(item: Item): Promise<Build> {
  if (item.engine !== 'CSS') {
    const { draws } = await import('./drawings')
    const { paint, fragment } = await draws['./effects/' + item.id + '.ts']()
    return canvas(paint, fragment ? webgl(fragment) : undefined)
  }
  const { Scene, css } = await scenes['./effects/' + item.id + '.tsx']()
  return dom(css, Scene)
}
