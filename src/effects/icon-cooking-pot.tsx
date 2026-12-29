// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .lid { transform-origin: 12px 8px; animation: lid var(--beat); }
  @keyframes lid {
    9% { transform: none; }
    32% { transform: translateY(-1.5px) rotate(-9deg); }
    47% { transform: translateY(-.8px) rotate(2deg); }
    58% { transform: translateY(-1.3px) rotate(-4deg); }
    71% { transform: none; }
  }
  .steamPuff { animation: steamPuff var(--beat); }
  @keyframes steamPuff {
    0%,18%,74%,100% {opacity:0 }
    33% {opacity:.85 }
    18% {transform:translateY(2px) }
    72% {transform:translateY(-3.2px) }
  }
  .trace-cooking-pot { stroke-dasharray: 9.6 36.28; animation: trace-cooking-pot var(--beat); }
  @keyframes trace-cooking-pot {
    0%, 12% {stroke-dashoffset:10.6;opacity:0 }
    18% {opacity:.9 }
    61% {stroke-dashoffset:-34.28;opacity:.65 }
    67%,100% {stroke-dashoffset:-36.28;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2 12h20" />
      <path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" />
      <path class="trace-cooking-pot tracer" d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" />
      <path class="lid" d="m4 8 16-4" />
      <path
        class="lid"
        d="m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8"
      />
      <path class="steamPuff" d="M6 10q-2-1-1-3m10 3q2-1 1-3" stroke-width="1.3" />
    </svg>
  )
}
