// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    10% { transform: scale(.86); }
    37% { transform: scale(1.23); }
    49% { transform: scale(1.12); }
    62% { transform: scale(1.15); }
    86% { transform: none; }
  }
  .trace-zoom-in { stroke-dasharray: 10 51.94; animation: trace-zoom-in var(--beat); }
  @keyframes trace-zoom-in {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    73% {stroke-dashoffset:-49.94;opacity:.65 }
    79%,100% {stroke-dashoffset:-51.94;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <circle class="wash" cx="11" cy="11" r="8" />
        <circle class="trace-zoom-in tracer" cx="11" cy="11" r="8" />
        <line x1="21" x2="16.65" y1="21" y2="16.65" />
        <line x1="11" x2="11" y1="8" y2="14" />
        <line x1="8" x2="14" y1="11" y2="11" />
      </g>
    </svg>
  )
}
