import { t } from './i18n'
import { onCleanup } from 'bingox'
import { Player, type Build, type MotionOptions } from './motion/Player'
import { buildFor } from './library'
import { isIcon, type Item } from './catalog'

// A gallery card or detail view has a stable item ID for the lifetime of its BingoX scope.
export function GalleryPlayer(props: {
  item: Item
  options: MotionOptions
  label?: string
  thumbnail?: boolean
  paused: boolean
  restart?: number
}) {
  // Open adjacent cards on opposite halves of the wipe so they don't all hold on the same slide.
  // The 0.5.0 Canvas transitions have a built-in 0.52 radian phase offset.
  function initialPhase() {
    // Keep all strokes visible when reduced motion starts a drawing mid-gesture.
    if (isIcon(props.item.category)) return 0
    if (!props.thumbnail || props.item.category !== 'transition') return
    const reverse = props.item.engine === 'Canvas' && props.item.id.length % 2 === 1
    const offset = props.item.release === '0.5.0' ? 0.52 / (2 * Math.PI) : 0
    return (reverse ? 0.75 : 0.25) - offset
  }
  let scene: { build: Build } | undefined
  let failed = false
  const controller = new AbortController()
  onCleanup(() => controller.abort())
  async function load() {
    failed = false
    try {
      const build = await buildFor(props.item)
      if (!controller.signal.aborted) scene = { build }
    } catch {
      if (!controller.signal.aborted) failed = true
    }
  }
  void load()
  return (
    <>
      {scene && (
        <Player
          build={scene.build}
          options={props.options}
          paused={props.paused}
          restart={props.restart}
          label={props.label}
          initialPhase={initialPhase()}
        />
      )}
      {failed && (
        <span class="scene-error" role="status">
          {t('loadError')}
        </span>
      )}
    </>
  )
}
