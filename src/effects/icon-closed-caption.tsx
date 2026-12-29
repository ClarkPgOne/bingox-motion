// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 8px 12px; stroke-dasharray: 12.45; animation: part1 var(--beat); }
  @keyframes part1 {
    0%, 21%, 75%, 100% {stroke-dashoffset:0 }
    35% {stroke-dashoffset:10.96;opacity:.32 }
    69% {stroke-dashoffset:0;opacity:1 }
  }
  .part2 { transform-origin: 15px 12px; stroke-dasharray: 12.45; animation: part2 var(--beat); }
  @keyframes part2 {
    0%, 21%, 75%, 100% {stroke-dashoffset:0 }
    35% {stroke-dashoffset:10.96;opacity:.32 }
    69% {stroke-dashoffset:0;opacity:1 }
  }
  .trace-closed-caption { stroke-dasharray: 3.21 13.45; animation: trace-closed-caption var(--beat); }
  @keyframes trace-closed-caption {
    0%, 14% {stroke-dashoffset:4.21;opacity:0 }
    20% {opacity:.9 }
    44% {stroke-dashoffset:-11.45;opacity:.65 }
    50%,100% {stroke-dashoffset:-13.45;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="part1" d="M10 9.17a3 3 0 1 0 0 5.66" />
      <g class="part2">
        <path d="M17 9.17a3 3 0 1 0 0 5.66" />
        <path class="trace-closed-caption tracer" d="M17 9.17a3 3 0 1 0 0 5.66" />
      </g>
      <rect class="wash" x="2" y="5" width="20" height="14" rx="2" />
    </svg>
  )
}
