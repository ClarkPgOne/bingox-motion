// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .pivot { transform-origin: 12px 13px; animation: pivot var(--beat); }
  @keyframes pivot {
    8% { transform: none; }
    85% { transform: rotate(360deg); }
    100% { transform: rotate(360deg); }
  }
  .trace-washing-machine { stroke-dasharray: 10 73.31; animation: trace-washing-machine var(--beat); }
  @keyframes trace-washing-machine {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-71.31;opacity:.65 }
    80%,100% {stroke-dashoffset:-73.31;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 6h3" />
      <path d="M17 6h.01" />
      <rect class="wash" width="18" height="20" x="3" y="2" rx="2" />
      <rect class="trace-washing-machine tracer" width="18" height="20" x="3" y="2" rx="2" />
      <circle cx="12" cy="13" r="5" />
      <path class="pivot" d="M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5" />
    </svg>
  )
}
