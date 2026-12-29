import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .piece { transform-origin:16px 12px; animation:align var(--beat) }
  .socket { transform-origin:4px 12px; animation:cushion var(--beat) }
  .spark { transform-origin:11px 12px; animation:flash var(--beat) }
  @keyframes align {
    0%,9%,55%,100% { transform:none }
    29% { transform:translate(4.2px,-2.3px) rotate(10deg) }
    42% { transform:translateX(3.5px) }
    53% { transform:translateX(-.3px) }
  }
  @keyframes cushion { 48%,66% { transform:none } 54% { transform:scaleX(.95) } }
  @keyframes flash {
    0%,52%,86%,100% { opacity:0 }
    52% { transform:scale(.78) }
    60% { opacity:1 }
    82% { transform:scale(1.12) }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="socket wash" d="M11 5H5q-2 0-2 2v10q0 2 2 2h6v-4a3 3 0 0 1 0-6Z" />
      <path class="piece paper" d="M11 5h8q2 0 2 2v10q0 2-2 2h-8v-4a3 3 0 0 1 0-6Z" />
      <path
        class="spark"
        d="M11 2V.5M7.7 2.7 6.6 1.6m7.7 1.1 1.1-1.1M11 22v1.5M8 21.4l-1.1 1.1m7.1-1.1 1.1 1.1"
        stroke-width="1.4"
      />
    </svg>
  )
}
