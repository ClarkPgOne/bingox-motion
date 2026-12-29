// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 17px; animation: gesture var(--beat); }
  @keyframes gesture {
    12% { transform: scale(.77, .88); }
    34% { transform: scale(1.1, 1.03); }
    48% { transform: scale(1, 1); }
    67% { transform: none; }
  }
  .trace-wallet { stroke-dasharray: 10 63.85; animation: trace-wallet var(--beat); }
  @keyframes trace-wallet {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-61.85;opacity:.65 }
    80%,100% {stroke-dashoffset:-63.85;opacity:0 }
  }
  .part2 { transform-origin: 12px 13px; animation: part2 var(--beat); }
  @keyframes part2 {
    15% { transform: none; }
    36% { transform: scale(1.08, .72); }
    44% { transform: scale(1.08, .72); }
    80% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
        <path
          class="trace-wallet tracer"
          d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"
        />
        <path class="part2" d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
      </g>
    </svg>
  )
}
