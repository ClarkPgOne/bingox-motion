// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 18px 18px; animation: part1 var(--beat); }
  @keyframes part1 {
    20% { transform: none; }
    32% { transform: scale(.42); }
    46% { transform: scale(1.17); }
    63% { transform: none; }
  }
  .trace-git-merge { stroke-dasharray: 5.14 20.37; animation: trace-git-merge var(--beat); }
  @keyframes trace-git-merge {
    0%, 15% {stroke-dashoffset:6.14;opacity:0 }
    21% {opacity:.9 }
    51% {stroke-dashoffset:-18.37;opacity:.65 }
    57%,100% {stroke-dashoffset:-20.37;opacity:0 }
  }
  .part2 { transform-origin: 6px 6px; animation: part2 var(--beat); }
  @keyframes part2 {
    11% { transform: none; }
    23% { transform: scale(.42); }
    37% { transform: scale(1.17); }
    54% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="part1">
        <circle cx="18" cy="18" r="3" />
        <circle class="trace-git-merge tracer" cx="18" cy="18" r="3" />
      </g>
      <circle class="part2" cx="6" cy="6" r="3" />
      <path d="M6 21V9a9 9 0 0 0 9 9" />
    </svg>
  )
}
