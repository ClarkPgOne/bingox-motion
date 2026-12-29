// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    12% { transform: translateY(1px); }
    34% { transform: translateY(-3.6px); }
    47% { transform: translateY(-3px); }
    65% { transform: translateY(-3px); }
    88% { transform: none; }
  }
  .trace-trophy { stroke-dasharray: 10 45.99; animation: trace-trophy var(--beat); }
  @keyframes trace-trophy {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    69% {stroke-dashoffset:-43.99;opacity:.65 }
    75%,100% {stroke-dashoffset:-45.99;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2" />
        <path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2" />
        <path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3" />
        <path d="M4 22h16" />
        <path class="wash" d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" />
        <path class="trace-trophy tracer" d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" />
        <path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3" />
      </g>
    </svg>
  )
}
