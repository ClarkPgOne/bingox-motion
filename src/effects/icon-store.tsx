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
  .part1 { transform-origin: 12px 18px; animation: part1 var(--beat); }
  @keyframes part1 {
    17% { transform: none; }
    38% { transform: scale(1.08, .72); }
    46% { transform: scale(1.08, .72); }
    82% { transform: none; }
  }
  .trace-store { stroke-dasharray: 10 53.56; animation: trace-store var(--beat); }
  @keyframes trace-store {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-51.56;opacity:.65 }
    80%,100% {stroke-dashoffset:-53.56;opacity:0 }
  }
  .part3 { transform-origin: 12px 15.97px; animation: part3 var(--beat); }
  @keyframes part3 {
    16% { transform: none; }
    37% { transform: scale(1.08, .72); }
    45% { transform: scale(1.08, .72); }
    81% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path class="part1" d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" />
        <path d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244" />
        <path
          class="trace-store tracer"
          d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"
        />
        <path class="part3" d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" />
      </g>
    </svg>
  )
}
