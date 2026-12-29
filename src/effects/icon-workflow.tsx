// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 7px 7px; stroke-dasharray: 28.31; animation: part1 var(--beat); }
  @keyframes part1 {
    0%, 11%, 65%, 100% {stroke-dashoffset:0 }
    25% {stroke-dashoffset:24.92;opacity:.32 }
    59% {stroke-dashoffset:0;opacity:1 }
  }
  .part2 { transform-origin: 10px 14px; stroke-dasharray: 12.14; animation: part2 var(--beat); }
  @keyframes part2 {
    0%, 15%, 69%, 100% {stroke-dashoffset:0 }
    29% {stroke-dashoffset:10.68;opacity:.32 }
    63% {stroke-dashoffset:0;opacity:1 }
  }
  .part3 { transform-origin: 17px 17px; stroke-dasharray: 28.31; animation: part3 var(--beat); }
  @keyframes part3 {
    0%, 19%, 73%, 100% {stroke-dashoffset:0 }
    33% {stroke-dashoffset:24.92;opacity:.32 }
    67% {stroke-dashoffset:0;opacity:1 }
  }
  .trace-workflow { stroke-dasharray: 7.65 29.31; animation: trace-workflow var(--beat); }
  @keyframes trace-workflow {
    0%, 15% {stroke-dashoffset:8.65;opacity:0 }
    21% {opacity:.9 }
    58% {stroke-dashoffset:-27.31;opacity:.65 }
    64%,100% {stroke-dashoffset:-29.31;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <rect class="part1 wash" width="8" height="8" x="3" y="3" rx="2" />
      <path class="part2" d="M7 11v4a2 2 0 0 0 2 2h4" />
      <g class="part3">
        <rect width="8" height="8" x="13" y="13" rx="2" />
        <rect class="trace-workflow tracer" width="8" height="8" x="13" y="13" rx="2" />
      </g>
    </svg>
  )
}
