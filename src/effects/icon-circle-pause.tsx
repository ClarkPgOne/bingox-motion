// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    13% { transform: none; }
    26% { transform: scale(.73); }
    39% { transform: scale(1.13); }
    50% { transform: scale(.93); }
    60% { transform: scale(1.04); }
    73% { transform: none; }
  }
  .trace-circle-pause { stroke-dasharray: 10 64.43; animation: trace-circle-pause var(--beat); }
  @keyframes trace-circle-pause {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-62.43;opacity:.65 }
    80%,100% {stroke-dashoffset:-64.43;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <circle class="wash" cx="12" cy="12" r="10" />
        <circle class="trace-circle-pause tracer" cx="12" cy="12" r="10" />
        <line x1="10" x2="10" y1="15" y2="9" />
        <line x1="14" x2="14" y1="15" y2="9" />
      </g>
    </svg>
  )
}
