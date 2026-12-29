// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part2 { transform-origin: 18px 6px; animation: part2 var(--beat); }
  @keyframes part2 {
    16% { transform: none; }
    28% { transform: scale(.42); }
    42% { transform: scale(1.17); }
    59% { transform: none; }
  }
  .trace-git-branch { stroke-dasharray: 5.14 20.37; animation: trace-git-branch var(--beat); }
  @keyframes trace-git-branch {
    0%, 15% {stroke-dashoffset:6.14;opacity:0 }
    21% {opacity:.9 }
    51% {stroke-dashoffset:-18.37;opacity:.65 }
    57%,100% {stroke-dashoffset:-20.37;opacity:0 }
  }
  .part3 { transform-origin: 6px 18px; animation: part3 var(--beat); }
  @keyframes part3 {
    14% { transform: none; }
    26% { transform: scale(.42); }
    40% { transform: scale(1.17); }
    57% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M15 6a9 9 0 0 0-9 9V3" />
      <g class="part2">
        <circle cx="18" cy="6" r="3" />
        <circle class="trace-git-branch tracer" cx="18" cy="6" r="3" />
      </g>
      <circle class="part3" cx="6" cy="18" r="3" />
    </svg>
  )
}
