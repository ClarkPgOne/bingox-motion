// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .pivot { transform-origin: 12px 12px; animation: pivot var(--beat); }
  @keyframes pivot {
    8% { transform: none; }
    85% { transform: rotate(360deg); }
    100% { transform: rotate(360deg); }
  }
  .trace-chart-radar { stroke-dasharray: 10 50.46; animation: trace-chart-radar var(--beat); }
  @keyframes trace-chart-radar {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    72% {stroke-dashoffset:-48.46;opacity:.65 }
    78%,100% {stroke-dashoffset:-50.46;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="pivot" d="M12 2v10" />
      <path class="wash" d="m16 18 3.085-8.125L12 4.103 3.473 9.442l3.196 10.554z" />
      <path class="trace-chart-radar tracer" d="m16 18 3.085-8.125L12 4.103 3.473 9.442l3.196 10.554z" />
      <path d="m2 9 10 3 6 9" />
      <path d="m6 21 6-9 10-3" />
    </svg>
  )
}
