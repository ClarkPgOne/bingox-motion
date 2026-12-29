import lucideLicense from '../public/lucide-LICENSE.txt?raw'
import { iconBase } from './motion/icon'
import type { Item } from './catalog'
import type { MotionOptions } from './motion/Player'
import uiRuntime from './motion/ui.ts?raw'
import webglRuntime from './motion/webgl.ts?raw'
import player from './motion/Player.tsx?raw'
import cssRuntime from './motion/dom.ts?raw'
import canvasRuntime from './motion/canvas.ts?raw'

// The gallery only needs the preview files. Load the source index on the first detail view.
export async function loadSceneSource(item: Item) {
  const { files } = await (item.engine === 'CSS' ? import('./sourceFiles') : import('./drawingSources'))
  return files['./effects/' + item.id + (item.engine === 'CSS' ? '.tsx' : '.ts')]()
}

export function componentName(item: Item) {
  return (
    'Motion' +
    item.id
      .split('-')
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join('')
  )
}

// Assemble the same typed scene and driver used by the live preview. No code evaluation.
export function sourceFor(item: Item, options: MotionOptions, scene: string) {
  const css = item.engine === 'CSS'
  const gpu = item.engine === 'WebGL'
  const engine = (css ? cssRuntime : canvasRuntime + (gpu ? '\n' + webglRuntime : '')).replace(
    /^import .*\n/gm,
    '',
  )
  const header = player.replace('import { effect', css ? 'import { mount, effect' : 'import { effect')
  return (
    [
      '// BingoX Motion · ' +
        item.english +
        ' · MIT\n' +
        (item.components?.length ? '// Requires @bingox/ui 0.1.0 and Vite for inline styles.\n' : '') +
        header.split('\n')[0],
      'const options: MotionOptions = ' + JSON.stringify(options, null, 2),
      'export default function ' +
        componentName(item) +
        '() {\n  return <Player build={' +
        (css ? 'dom(css, Scene)' : gpu ? 'canvas(paint, webgl(fragment))' : 'canvas(paint)') +
        '} options={options} label={' +
        JSON.stringify(item.english) +
        '} />\n}',
      scene
        .replace(
          /^\/\/ SVG geometry adapted from Lucide .*$/m,
          () => '/* SVG geometry adapted from Lucide and Feather.\n' + lucideLicense.trim() + '\n*/',
        )
        .replace(
          /^import .* from '\.\.\/motion\/icon'$/m,
          () => 'const iconBase = ' + JSON.stringify(iconBase),
        )
        .replace(/^import type .*$/gm, '')
        .replace(/^import .* from '\.\.\/motion\/ui'\s*$/m, () =>
          uiRuntime.replace("import { onCleanup } from 'bingox'", ''),
        )
        .trim(),
      engine.trim(),
      header.slice(header.indexOf('\n')).trim(),
    ].join('\n\n') + '\n'
  )
}
