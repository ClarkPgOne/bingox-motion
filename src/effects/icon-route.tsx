// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part2 { transform-origin: 18px 19px; animation: part2 var(--beat); }
  @keyframes part2 {
    20% { transform: none; }
    32% { transform: scale(.42); }
    46% { transform: scale(1.17); }
    63% { transform: none; }
  }
  .trace-route { stroke-dasharray: 5.14 20.37; animation: trace-route var(--beat); }
  @keyframes trace-route {
    0%, 15% {stroke-dashoffset:6.14;opacity:0 }
    21% {opacity:.9 }
    51% {stroke-dashoffset:-18.37;opacity:.65 }
    57%,100% {stroke-dashoffset:-20.37;opacity:0 }
  }
  .part3 { transform-origin: 6px 5px; animation: part3 var(--beat); }
  @keyframes part3 {
    10% { transform: none; }
    22% { transform: scale(.42); }
    36% { transform: scale(1.17); }
    53% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 5h8.5a1 1 0 010 7h-11a1 1 0 000 7H15" />
      <g class="part2">
        <circle cx="18" cy="19" r="3" />
        <circle class="trace-route tracer" cx="18" cy="19" r="3" />
      </g>
      <circle class="part3" cx="6" cy="5" r="3" />
    </svg>
  )
}
