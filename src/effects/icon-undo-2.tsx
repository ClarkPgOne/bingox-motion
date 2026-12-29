// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    16% { transform: translateX(1.4px) translateY(0.0px); }
    37% { transform: translateX(-3.5px) translateY(0.0px); }
    57% { transform: translateX(-1.9px) translateY(0.0px); }
    79% { transform: none; }
  }
  .trace-undo-2 { stroke-dasharray: 8.76 33.28; animation: trace-undo-2 var(--beat); }
  @keyframes trace-undo-2 {
    0%, 12% {stroke-dashoffset:9.76;opacity:0 }
    18% {opacity:.9 }
    58% {stroke-dashoffset:-31.28;opacity:.65 }
    64%,100% {stroke-dashoffset:-33.28;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M9 14 4 9l5-5" />
        <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" />
        <path class="trace-undo-2 tracer" d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" />
      </g>
    </svg>
  )
}
