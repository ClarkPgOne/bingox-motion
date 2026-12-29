// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 21px; animation: gesture var(--beat); }
  @keyframes gesture {
    12% { transform: none; }
    29% { transform: translateY(-3px); }
    43% { transform: scale(1.11, .76); }
    52% { transform: translateY(-.9px) scale(.98, 1.05); }
    65% { transform: none; }
  }
  .trace-inbox { stroke-dasharray: 10 65.65; animation: trace-inbox var(--beat); }
  @keyframes trace-inbox {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-63.65;opacity:.65 }
    80%,100% {stroke-dashoffset:-65.65;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
        <path
          class="wash"
          d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"
        />
        <path
          class="trace-inbox tracer"
          d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"
        />
      </g>
    </svg>
  )
}
