// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    16% { transform: translateX(-1.4px) translateY(0.0px); }
    37% { transform: translateX(3.5px) translateY(0.0px); }
    57% { transform: translateX(1.9px) translateY(0.0px); }
    79% { transform: none; }
  }
  .trace-log-in { stroke-dasharray: 7.92 30.28; animation: trace-log-in var(--beat); }
  @keyframes trace-log-in {
    0%, 15% {stroke-dashoffset:8.92;opacity:0 }
    21% {opacity:.9 }
    59% {stroke-dashoffset:-28.28;opacity:.65 }
    65%,100% {stroke-dashoffset:-30.28;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="m10 17 5-5-5-5" />
        <path d="M15 12H3" />
        <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
        <path class="trace-log-in tracer" d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
      </g>
    </svg>
  )
}
