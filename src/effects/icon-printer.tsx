// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    16% { transform: translateX(0.0px) translateY(-1.4px); }
    37% { transform: translateX(0.0px) translateY(3.5px); }
    57% { transform: translateX(0.0px) translateY(1.9px); }
    79% { transform: none; }
  }
  .trace-printer { stroke-dasharray: 10 44.57; animation: trace-printer var(--beat); }
  @keyframes trace-printer {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    67% {stroke-dashoffset:-42.57;opacity:.65 }
    73%,100% {stroke-dashoffset:-44.57;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
        <path
          class="trace-printer tracer"
          d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"
        />
        <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
        <rect x="6" y="14" width="12" height="8" rx="1" />
      </g>
    </svg>
  )
}
