import { effect, onCleanup } from 'bingox'

export interface MotionOptions {
  duration: number
  delay: number
  scale: number
  color: string
  easing: 'linear' | 'ease-in' | 'ease-out' | 'ease-in-out'
  text?: string
  trigger: 'loop' | 'hover' | 'click' | 'scroll'
}

interface Timeline {
  pointer?(x: number, y: number, kind: 'move' | 'press' | 'leave'): void
  play(): void
  pause(): void
  seek(fraction: number): void
  dispose(): void
}

export type Build = (view: HTMLElement, options: MotionOptions) => Timeline

// Keep each instance's styles, timeline and cleanup in its own BingoX scope.
export function Player(props: {
  build: Build
  options: MotionOptions
  paused?: boolean
  label?: string
  initialPhase?: number
  restart?: number
}) {
  function attach(host: HTMLDivElement) {
    const root = host.attachShadow({ mode: 'open' })
    const view = document.createElement('bx-motion-frame')
    const style = document.createElement('style')
    style.textContent = `
      :host{display:block;position:relative;overflow:hidden;isolation:isolate}
      .view{position:absolute;inset:0;overflow:hidden;display:grid;place-items:center;
        container-type:size;background:#f4f4ff;color:white;font-family:"Helvetica Neue",Arial,sans-serif;
        font-size:14px;line-height:1.15;--x:0;--y:0}
      *,*::before,*::after{box-sizing:border-box}
      .view>*{grid-area:1/1}
      .view[data-paused] *,.view[data-paused] *::before,.view[data-paused] *::after{
        animation-play-state:paused!important;transition:none!important
      }
      .track{position:absolute;inset:0;overflow-y:auto;overscroll-behavior:contain}
      .track::after{content:"";display:block;height:300%}
      @media(prefers-reduced-motion:reduce){.view *{transition:none!important}}
    `
    view.className = 'view'
    view.lang = 'en'
    root.append(style, view)
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const state = { visible: false, paused: false, active: false, waiting: false, timer: 0 }
    let timeline: Timeline | undefined

    function update() {
      if (!timeline) return
      const paused = state.paused || !state.active || !state.visible || document.hidden
      if (paused) {
        clearTimeout(state.timer)
        state.waiting = false
        timeline.pause()
      } else if (!state.waiting) {
        state.waiting = true
        state.timer = window.setTimeout(() => timeline?.play(), props.options.delay)
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      state.visible = entry.isIntersecting
      update()
    })
    queueMicrotask(() => {
      if (host.isConnected) observer.observe(host)
    })
    document.addEventListener('visibilitychange', update)
    function motionPreference() {
      state.paused = props.paused ?? media.matches
      view.toggleAttribute('data-paused', state.paused)
      update()
    }
    media.addEventListener('change', motionPreference)
    effect(motionPreference)
    effect(() => {
      const options = props.options
      void props.restart
      const { trigger } = options
      const controller = new AbortController()
      const { signal } = controller
      view.style.setProperty('--ink', options.color)
      view.style.setProperty('--d', options.duration + 'ms')
      view.style.setProperty('--ease', options.easing)
      view.style.setProperty('--size', String(options.scale))
      timeline = props.build(view, options)
      state.active = trigger === 'loop' || (trigger === 'click' && !!props.restart)
      state.waiting = false
      // Start transition thumbnails mid-wipe so the mask is visible even when paused.
      timeline.seek(
        props.initialPhase ??
          (state.paused || (trigger === 'click' && !state.active && view.querySelector('canvas'))
            ? 0.36
            : 0),
      )
      function start() {
        if (state.paused) return
        state.active = false
        update()
        timeline?.seek(0)
        state.active = true
        update()
      }
      function point(event: PointerEvent) {
        if (state.paused || trigger === 'scroll') return
        const rect = host.getBoundingClientRect()
        if (!rect.width || !rect.height) return
        const x = (2 * (event.clientX - rect.left)) / rect.width - 1
        const y = (2 * (event.clientY - rect.top)) / rect.height - 1
        if (timeline?.pointer) timeline.pointer(x, y, event.type === 'pointerdown' ? 'press' : 'move')
        else {
          view.style.setProperty('--x', String(x))
          view.style.setProperty('--y', String(y))
        }
      }
      host.addEventListener('pointermove', point, { signal })
      host.addEventListener('pointerdown', point, { signal })
      host.addEventListener(
        'pointerenter',
        () => {
          if (!state.paused && trigger !== 'scroll') view.setAttribute('data-over', '')
          if (trigger === 'hover') start()
        },
        { signal },
      )
      host.addEventListener(
        'pointerleave',
        () => {
          timeline?.pointer?.(0, 0, 'leave')
          view.removeAttribute('data-over')
          if (state.paused || !state.active) timeline?.pause()
          view.style.setProperty('--x', '0')
          view.style.setProperty('--y', '0')
          if (trigger === 'hover') {
            state.active = false
            update()
          }
        },
        { signal },
      )
      if (trigger === 'click' || trigger === 'hover') {
        host.addEventListener('click', start, { signal })
        host.addEventListener(
          'keydown',
          (e) => {
            if (e.key === ' ' || e.key === 'Enter') {
              e.preventDefault()
              start()
            }
          },
          { signal },
        )
      }
      let track: HTMLDivElement | undefined
      if (trigger === 'scroll') {
        track = document.createElement('div')
        track.className = 'track'
        track.tabIndex = 0
        track.setAttribute('aria-label', 'Scroll to control the animation')
        root.append(track)
        track.addEventListener(
          'scroll',
          () => {
            if (track && !state.paused)
              timeline?.seek(
                Math.min(0.9999, track.scrollTop / Math.max(1, track.scrollHeight - track.clientHeight)),
              )
          },
          { signal },
        )
      }
      update()
      onCleanup(() => {
        clearTimeout(state.timer)
        controller.abort()
        track?.remove()
        timeline?.dispose()
        timeline = undefined
        view.removeAttribute('data-over')
      })
    })
    onCleanup(() => {
      observer.disconnect()
      media.removeEventListener('change', motionPreference)
      document.removeEventListener('visibilitychange', update)
    })
  }
  return (
    <div
      ref={attach}
      style="width:100%;height:100%;min-height:1px;aspect-ratio:18/11"
      aria-label={props.label}
      role={
        props.options.trigger === 'click' || props.options.trigger === 'hover'
          ? 'button'
          : props.options.trigger === 'scroll'
            ? 'group'
            : 'img'
      }
      tabindex={props.options.trigger === 'click' || props.options.trigger === 'hover' ? 0 : -1}
    />
  )
}
