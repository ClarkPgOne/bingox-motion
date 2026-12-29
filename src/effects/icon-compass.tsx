// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .pivot { transform-origin: 12px 12px; animation: pivot var(--beat); }
  @keyframes pivot {
    8% { transform: none; }
    35% { transform: rotate(-105deg); }
    50% { transform: rotate(-89.2deg); }
    59% { transform: rotate(-94.5deg); }
    88% { transform: none; }
  }
  .trace-compass { stroke-dasharray: 10 64.43; animation: trace-compass var(--beat); }
  @keyframes trace-compass {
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
      <circle class="trace-compass tracer" cx="12" cy="12" r="10" />
      <path
        class="pivot"
        d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"
      />
    </svg>
  )
}
