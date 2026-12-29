// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .pivot { transform-origin: 12px 14px; animation: pivot var(--beat); }
  @keyframes pivot {
    8% { transform: none; }
    35% { transform: rotate(-107deg); }
    50% { transform: rotate(-91.0deg); }
    59% { transform: rotate(-96.3deg); }
    88% { transform: none; }
  }
  .trace-gauge { stroke-dasharray: 10 43.89; animation: trace-gauge var(--beat); }
  @keyframes trace-gauge {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    67% {stroke-dashoffset:-41.89;opacity:.65 }
    73%,100% {stroke-dashoffset:-43.89;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="pivot" d="m12 14 4-4" />
      <path d="M3.34 19a10 10 0 1 1 17.32 0" />
      <path class="trace-gauge tracer" d="M3.34 19a10 10 0 1 1 17.32 0" />
    </svg>
  )
}
