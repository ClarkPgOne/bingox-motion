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
  .trace-hotel { stroke-dasharray: 10 69.31; animation: trace-hotel var(--beat); }
  @keyframes trace-hotel {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-67.31;opacity:.65 }
    80%,100% {stroke-dashoffset:-69.31;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M10 22v-6.57" />
        <path d="M12 11h.01" />
        <path d="M12 7h.01" />
        <path d="M14 15.43V22" />
        <path d="M15 16a5 5 0 0 0-6 0" />
        <path d="M16 11h.01" />
        <path d="M16 7h.01" />
        <path d="M8 11h.01" />
        <path d="M8 7h.01" />
        <rect class="wash" x="4" y="2" width="16" height="20" rx="2" />
        <rect class="trace-hotel tracer" x="4" y="2" width="16" height="20" rx="2" />
      </g>
    </svg>
  )
}
