// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 20px; animation: gesture var(--beat); }
  @keyframes gesture {
    11% { transform: none; }
    37% { transform: scale(1.08, .78); }
    55% { transform: scale(1.08, .78); }
    74% { transform: scale(.98, 1.03); }
    86% { transform: none; }
  }
  .trace-ice-cream-cone { stroke-dasharray: 6.88 26.59; animation: trace-ice-cream-cone var(--beat); }
  @keyframes trace-ice-cream-cone {
    0%, 12% {stroke-dashoffset:7.88;opacity:0 }
    18% {opacity:.9 }
    53% {stroke-dashoffset:-24.59;opacity:.65 }
    59%,100% {stroke-dashoffset:-26.59;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="m7 11 4.08 10.35a1 1 0 0 0 1.84 0L17 11" />
        <path class="trace-ice-cream-cone tracer" d="m7 11 4.08 10.35a1 1 0 0 0 1.84 0L17 11" />
        <path d="M17 7A5 5 0 0 0 7 7" />
        <path d="M17 7a2 2 0 0 1 0 4H7a2 2 0 0 1 0-4" />
      </g>
    </svg>
  )
}
