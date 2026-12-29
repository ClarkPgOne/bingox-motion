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
  .trace-warehouse { stroke-dasharray: 10 70.46; animation: trace-warehouse var(--beat); }
  @keyframes trace-warehouse {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-68.46;opacity:.65 }
    80%,100% {stroke-dashoffset:-70.46;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11" />
        <path
          class="wash"
          d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z"
        />
        <path
          class="trace-warehouse tracer"
          d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z"
        />
        <path d="M6 13h12" />
        <path d="M6 17h12" />
      </g>
    </svg>
  )
}
