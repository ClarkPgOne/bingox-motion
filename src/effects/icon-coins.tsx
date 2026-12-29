// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    9% { transform: none; }
    25% { transform: scale(.14, 1.05); }
    42% { transform: scale(-1, 1); }
    55% { transform: scale(-1, 1); }
    72% { transform: scale(-.06, 1.04); }
    88% { transform: none; }
  }
  .trace-coins { stroke-dasharray: 10 38.74; animation: trace-coins var(--beat); }
  @keyframes trace-coins {
    0%, 14% {stroke-dashoffset:11;opacity:0 }
    20% {opacity:.9 }
    65% {stroke-dashoffset:-36.74;opacity:.65 }
    71%,100% {stroke-dashoffset:-38.74;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M13.744 17.736a6 6 0 1 1-7.48-7.48" />
        <path d="M15 6h1v4" />
        <path d="m6.134 14.768.866-.5 2 3.464" />
        <circle class="wash" cx="16" cy="8" r="6" />
        <circle class="trace-coins tracer" cx="16" cy="8" r="6" />
      </g>
    </svg>
  )
}
