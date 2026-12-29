import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .upper { transform-origin:19px 12px; animation:tearTop var(--beat) }
  .lower { transform-origin:19px 12px; animation:tearBase var(--beat) }
  .seam { transform-origin:3px 11px; animation:perforate var(--beat) }
  @keyframes perforate {
    0%,7% { transform:scaleX(0); opacity:0 }
    14% { opacity:.8 }
    38% { transform:scaleX(1); opacity:1 }
    45%,100% { transform:scaleX(1); opacity:0 }
  }
  @keyframes tearTop {
    0%,26%,97%,100% { transform:none }
    42% { transform:rotate(8deg) }
    55%,73% { transform:translate(-1px,-1.8px) rotate(-2deg) }
  }
  @keyframes tearBase {
    0%,27%,97%,100% { transform:none }
    42% { transform:rotate(-7deg) }
    56% { transform:translate(1.5px,2px) rotate(3deg) }
    66%,79% { transform:translate(1px,1.45px) }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="upper">
        <path
          class="wash"
          d="M4.5 11.9V5q0-2 2-2H15l4.5 4.4V12l-2.5-1.4-2.5 1.4-2.5-1.4L9.5 12 7 10.6Z"
        />
        <path d="M15 3v4.5h4.5m-12 0h4" />
      </g>
      <g class="lower">
        <path d="M4.5 12 7 10.6 9.5 12l2.5-1.4 2.5 1.4 2.5-1.4 2.5 1.4v7q0 2-2 2h-11q-2 0-2-2Z" />
        <path d="M8 16.5h7" />
      </g>
      <path class="seam" d="M4.5 11.4h15" stroke-dasharray="1 3" stroke-width="2.4" />
    </svg>
  )
}
