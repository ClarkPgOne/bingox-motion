import type { Build, MotionOptions } from './Player'

export interface Gesture {
  text?: string
  x: number
  y: number
  focus: number
  pulse: number
  impulse: number
  scale: number
  tapX: number
  tapY: number
}

export type Paint = (c: CanvasRenderingContext2D, phase: number, ink: string, pointer: Gesture) => void

export type Surface = {
  el: HTMLCanvasElement
  draw(t: number, pointer: Gesture, options: MotionOptions): void
  dispose(): void
}
export type Renderer = (view: HTMLElement) => Surface | undefined

// All Canvas scenes use a shared 360 × 220 coordinate system.
function plane(paint: Paint): Surface {
  const el = document.createElement('canvas')
  const ctx = el.getContext('2d')!
  return {
    el,
    draw(t, pointer, options) {
      ctx.save()
      ctx.clearRect(0, 0, el.width, el.height)
      ctx.translate(el.width / 2, el.height / 2)
      ctx.scale((el.width / 360) * options.scale, (el.height / 220) * options.scale)
      ctx.translate(-180, -110)
      paint(ctx, t, options.color, pointer)
      ctx.restore()
    },
    dispose() {
      el.width = el.height = 0
    },
  }
}

export function canvas(paint: Paint, renderer?: Renderer): Build {
  return (view, options) => {
    const surface = renderer?.(view) ?? plane(paint)
    const { el } = surface
    el.style.cssText = 'display:block;width:100%;height:100%'
    view.append(el)
    let frame = 0,
      phase = 0,
      last = 0,
      minInterval = 0
    let x = 0,
      y = 0,
      focus = 0
    const pointer: Gesture = {
      text: options.text,
      x: 0,
      y: 0,
      focus: 0,
      impulse: 0,
      scale: options.scale,
      pulse: 0,
      tapX: 0,
      tapY: 0,
    }
    function draw() {
      if (!view.isConnected || !el.width || !el.height) return
      const p = options.trigger === 'click' ? Math.min(phase, 1) : phase % 1
      const easing = options.easing
      const t =
        easing === 'linear'
          ? p
          : easing === 'ease-in'
            ? p * p
            : easing === 'ease-out'
              ? 1 - (1 - p) ** 2
              : p * p * (3 - 2 * p)
      surface.draw(t, pointer, options)
    }
    function tick(now: number) {
      const dt = last ? Math.min(now - last, 100) : 0
      if (!last || dt >= minInterval) {
        phase += dt / options.duration
        last = now
        const smooth = 1 - Math.exp(-dt / 95)
        pointer.x += (x - pointer.x) * smooth
        pointer.y += (y - pointer.y) * smooth
        pointer.focus += (focus - pointer.focus) * smooth
        // Integrate the burst for scenes that accelerate without jumping back after release.
        pointer.impulse += (pointer.pulse * dt) / 1000
        pointer.pulse = Math.max(0, pointer.pulse - dt / 1200)
        draw()
      }
      frame = options.trigger === 'click' && phase >= 1 ? 0 : requestAnimationFrame(tick)
    }
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      if (!width || !height) return
      // Keep several gallery tiles playing together without allocating full-screen framebuffers.
      const small = width < 470
      const cap = renderer ? (small ? 432 : 1152) : small ? 680 : 1920
      const dpr = Math.min(2, window.devicePixelRatio, cap / width)
      minInterval = small ? 30 : 0
      el.width = Math.round(width * dpr)
      el.height = Math.round(height * dpr)
      draw()
    })
    observer.observe(view)
    return {
      pointer(px, py, kind) {
        focus = kind === 'leave' ? 0 : 1
        x = focus * px
        y = focus * py
        if (kind === 'press') {
          pointer.tapX = px / options.scale
          pointer.tapY = py / options.scale
          pointer.pulse = 1
        }
      },
      play() {
        if (!frame) {
          last = 0
          frame = requestAnimationFrame(tick)
        }
      },
      pause() {
        cancelAnimationFrame(frame)
        frame = 0
      },
      seek(t) {
        phase = t
        draw()
      },
      dispose() {
        observer.disconnect()
        cancelAnimationFrame(frame)
        el.remove()
        surface.dispose()
      },
    }
  }
}
