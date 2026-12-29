// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    10% { transform: scale(.86); }
    37% { transform: scale(1.23); }
    49% { transform: scale(1.12); }
    62% { transform: scale(1.15); }
    86% { transform: none; }
  }
  .trace-train-front { stroke-dasharray: 10 56.88; animation: trace-train-front var(--beat); }
  @keyframes trace-train-front {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-54.88;opacity:.65 }
    80%,100% {stroke-dashoffset:-56.88;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M8 3.1V7a4 4 0 0 0 8 0V3.1" />
        <path d="m9 15-1-1" />
        <path d="m15 15 1-1" />
        <path class="wash" d="M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z" />
        <path
          class="trace-train-front tracer"
          d="M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z"
        />
        <path d="m8 19-2 3" />
        <path d="m16 19 2 3" />
      </g>
    </svg>
  )
}
