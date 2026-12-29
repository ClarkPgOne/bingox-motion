// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .pivot { transform-origin: 12px 12px; animation: pivot var(--beat); }
  @keyframes pivot {
    8% { transform: none; }
    35% { transform: rotate(89deg); }
    50% { transform: rotate(75.6deg); }
    59% { transform: rotate(80.1deg); }
    88% { transform: none; }
  }
  .trace-clock { stroke-dasharray: 10 64.43; animation: trace-clock var(--beat); }
  @keyframes trace-clock {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-62.43;opacity:.65 }
    80%,100% {stroke-dashoffset:-64.43;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <circle class="wash" cx="12" cy="12" r="10" />
      <circle class="trace-clock tracer" cx="12" cy="12" r="10" />
      <path class="pivot" d="M12 6v6l4 2" />
    </svg>
  )
}
