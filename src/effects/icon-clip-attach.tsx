import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .sheet { transform-origin:9px 14px; animation:holdPage var(--beat) }
  .clip { transform-origin:18px 8px; animation:slipOver var(--beat) }
  @keyframes holdPage {
    0%,100% { transform:none }
    19%,38% { transform:translate(-1.4px,1px) rotate(-6deg) }
    54% { transform:translateY(1.1px) rotate(2.5deg) }
    64%,80% { transform:none }
  }
  @keyframes slipOver {
    0%,100% { transform:none }
    18% { transform:translate(1px,-2.3px) rotate(36deg) }
    35% { transform:translate(-2.3px,-1px) rotate(-10deg) }
    53% { transform:translate(-.8px,1px) rotate(3deg) }
    64%,80% { transform:translate(-.6px,0) }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="sheet">
        <path class="wash" d="M15.5 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" />
        <path d="M8 10h3m-3 4h5m-5 3h3" />
      </g>
      <path class="clip" d="M14.8 5.5V4.8a3 3 0 0 1 6 0v5.7a3.6 3.6 0 0 1-7.2 0V7.8a2 2 0 0 1 4 0v2.6" />
    </svg>
  )
}
