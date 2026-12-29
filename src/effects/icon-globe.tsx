// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .trace-globe { stroke-dasharray: 10 64.43; animation: trace-globe var(--beat); }
  @keyframes trace-globe {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-62.43;opacity:.65 }
    80%,100% {stroke-dashoffset:-64.43;opacity:0 }
  }
  .part2 { transform-origin: 12px 12px; animation: part2 var(--beat); }
  @keyframes part2 {
    12% { transform: none; }
    32% { transform: scale(.18, 1); }
    50% { transform: scale(1.55, 1); }
    70% { transform: scale(.25, 1); }
    91% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <circle class="wash" cx="12" cy="12" r="10" />
      <circle class="trace-globe tracer" cx="12" cy="12" r="10" />
      <path class="part2" d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  )
}
