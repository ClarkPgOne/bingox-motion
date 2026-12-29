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
  .trace-house { stroke-dasharray: 10 65.01; animation: trace-house var(--beat); }
  @keyframes trace-house {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-63.01;opacity:.65 }
    80%,100% {stroke-dashoffset:-65.01;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
        <path
          class="wash"
          d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
        />
        <path
          class="trace-house tracer"
          d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
        />
      </g>
    </svg>
  )
}
