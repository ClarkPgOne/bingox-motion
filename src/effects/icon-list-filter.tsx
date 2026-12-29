// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    12% { transform: none; }
    35% { transform: scale(.64, 1.11); }
    51% { transform: scale(1.12, .92); }
    63% { transform: scale(.96, 1.03); }
    76% { transform: none; }
  }
  .trace-list-filter { stroke-dasharray: 5.6 22; animation: trace-list-filter var(--beat); }
  @keyframes trace-list-filter {
    0%, 12% {stroke-dashoffset:6.6;opacity:0 }
    18% {opacity:.9 }
    49% {stroke-dashoffset:-20;opacity:.65 }
    55%,100% {stroke-dashoffset:-22;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M2 5h20" />
        <path class="trace-list-filter tracer" d="M2 5h20" />
        <path d="M6 12h12" />
        <path d="M9 19h6" />
      </g>
    </svg>
  )
}
