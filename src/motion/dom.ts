import { mount } from 'bingox'
import type { Build } from './Player'

export function dom(css: string, Scene: () => Node): Build {
  return (view, options) => {
    const sheet = document.createElement('style')
    sheet.textContent = css
    const layer = document.createElement('bx-motion-art')
    layer.className = 'art'
    layer.style.cssText =
      'width:100%;height:100%;display:grid;place-items:center;position:relative;font-size:4cqw;transform:scale(var(--size))'
    view.append(sheet, layer)
    const unmount = mount(Scene, layer)
    let position = 0
    let playing = false
    // A BingoX ref may run before the node has been attached to the document.
    function sync() {
      for (const animation of view.getAnimations({ subtree: true })) {
        if (options.trigger === 'click') animation.effect?.updateTiming({ iterations: 1 })
        animation.currentTime = position * options.duration
        if (!playing) animation.pause()
      }
    }
    queueMicrotask(() => {
      if (layer.isConnected) sync()
    })
    // Drive component effects from real input. Scrubbing also works with touch and a pen.
    const events = new AbortController()
    const { signal } = events
    const stage = layer.querySelector<HTMLElement>('.stage')
    let start: { x: number; y: number; id: number; positions: number[] } | undefined
    const animations = () =>
      view.getAnimations({ subtree: true }).filter((a) => a instanceof CSSAnimation)
    if (stage && options.trigger === 'loop') {
      const axis = stage.dataset.scrub
      if (axis) {
        stage.addEventListener(
          'pointerdown',
          (event) => {
            if (!playing || start || !event.isPrimary) return
            stage.setPointerCapture(event.pointerId)
            const positions = animations().map((anim) => {
              anim.pause()
              return Number(anim.currentTime || 0)
            })
            start = { x: event.clientX, y: event.clientY, id: event.pointerId, positions }
          },
          { signal },
        )
        stage.addEventListener(
          'pointermove',
          (event) => {
            const anchor = start
            if (!anchor || anchor.id !== event.pointerId || !playing) return
            const rect = stage.getBoundingClientRect()
            const delta =
              axis === 'y'
                ? (event.clientY - anchor.y) / rect.height
                : (event.clientX - anchor.x) / rect.width
            animations().forEach((anim, i) => {
              anim.currentTime = Math.max(
                0,
                (anchor.positions[i] ?? 0) + options.duration * delta * 0.78,
              )
            })
          },
          { signal },
        )
        stage.addEventListener(
          'lostpointercapture',
          () => {
            if (!start) return
            start = undefined
            if (playing) for (const anim of animations()) anim.play()
          },
          { signal },
        )
      } else {
        const replay = () => {
          if (playing) {
            position = 0.08
            sync()
          }
        }
        stage.addEventListener('click', replay, { signal })
        stage.addEventListener('input', replay, { signal })
      }
    }
    return {
      play() {
        playing = true
        for (const item of view.getAnimations({ subtree: true })) item.play()
      },
      pause() {
        playing = false
        for (const item of view.getAnimations({ subtree: true })) item.pause()
      },
      seek(value) {
        position = value
        if (view.isConnected) sync()
      },
      dispose() {
        events.abort()
        unmount()
        layer.remove()
        sheet.remove()
      },
    }
  }
}
