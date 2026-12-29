// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 21px; animation: gesture var(--beat); }
  @keyframes gesture {
    13% { transform: scale(1.05, .7); }
    38% { transform: scale(.97, 1.12); }
    53% { transform: scale(1, .98); }
    68% { transform: none; }
  }
  .trace-thermometer { stroke-dasharray: 10 50.31; animation: trace-thermometer var(--beat); }
  @keyframes trace-thermometer {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    72% {stroke-dashoffset:-48.31;opacity:.65 }
    78%,100% {stroke-dashoffset:-50.31;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path class="wash" d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" />
        <path class="trace-thermometer tracer" d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" />
      </g>
    </svg>
  )
}
