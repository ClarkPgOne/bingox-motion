// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    9% { transform: none; }
    25% { transform: scale(.14, 1.05); }
    42% { transform: scale(-1, 1); }
    55% { transform: scale(-1, 1); }
    72% { transform: scale(-.06, 1.04); }
    88% { transform: none; }
  }
  .trace-hourglass { stroke-dasharray: 6.71 25.97; animation: trace-hourglass var(--beat); }
  @keyframes trace-hourglass {
    0%, 12% {stroke-dashoffset:7.71;opacity:0 }
    18% {opacity:.9 }
    52% {stroke-dashoffset:-23.97;opacity:.65 }
    58%,100% {stroke-dashoffset:-25.97;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M5 22h14" />
        <path d="M5 2h14" />
        <path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" />
        <path
          class="trace-hourglass tracer"
          d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"
        />
        <path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" />
      </g>
    </svg>
  )
}
