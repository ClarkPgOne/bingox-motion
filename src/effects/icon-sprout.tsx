// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 21px; animation: gesture var(--beat); }
  @keyframes gesture {
    13% { transform: scale(1.05, .7); }
    38% { transform: scale(.97, 1.12); }
    53% { transform: scale(1, .98); }
    68% { transform: none; }
  }
  .trace-sprout { stroke-dasharray: 9.38 35.52; animation: trace-sprout var(--beat); }
  @keyframes trace-sprout {
    0%, 14% {stroke-dashoffset:10.38;opacity:0 }
    20% {opacity:.9 }
    62% {stroke-dashoffset:-33.52;opacity:.65 }
    68%,100% {stroke-dashoffset:-35.52;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3" />
        <path
          class="trace-sprout tracer"
          d="M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3"
        />
        <path d="M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4" />
        <path d="M5 21h14" />
      </g>
    </svg>
  )
}
