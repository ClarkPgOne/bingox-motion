// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    15% { transform: translateX(-1.7px) translateY(1.7px) scale(.91); }
    37% { transform: translateX(3.5px) translateY(-3.5px) scale(1.06); }
    54% { transform: translateX(2px) translateY(-2px); }
    83% { transform: none; }
  }
  .trace-navigation { stroke-dasharray: 10 60.54; animation: trace-navigation var(--beat); }
  @keyframes trace-navigation {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-58.54;opacity:.65 }
    80%,100% {stroke-dashoffset:-60.54;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <polygon class="wash" points="3 11 22 2 13 21 11 13 3 11" />
        <polygon class="trace-navigation tracer" points="3 11 22 2 13 21 11 13 3 11" />
      </g>
    </svg>
  )
}
