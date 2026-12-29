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
  .trace-dumbbell { stroke-dasharray: 10 45.14; animation: trace-dumbbell var(--beat); }
  @keyframes trace-dumbbell {
    0%, 10% {stroke-dashoffset:11;opacity:0 }
    16% {opacity:.9 }
    66% {stroke-dashoffset:-43.14;opacity:.65 }
    72%,100% {stroke-dashoffset:-45.14;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z" />
        <path d="m2.5 21.5 1.4-1.4" />
        <path d="m20.1 3.9 1.4-1.4" />
        <path
          class="wash"
          d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"
        />
        <path
          class="trace-dumbbell tracer"
          d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"
        />
        <path d="m9.6 14.4 4.8-4.8" />
      </g>
    </svg>
  )
}
