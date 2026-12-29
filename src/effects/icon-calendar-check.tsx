// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 8px 3.5px; stroke-dasharray: 4; animation: part1 var(--beat); }
  @keyframes part1 {
    0%, 11%, 65%, 100% {stroke-dashoffset:0 }
    25% {stroke-dashoffset:3.52;opacity:.32 }
    59% {stroke-dashoffset:0;opacity:1 }
  }
  .part2 { transform-origin: 16px 3.5px; stroke-dasharray: 4; animation: part2 var(--beat); }
  @keyframes part2 {
    0%, 15%, 69%, 100% {stroke-dashoffset:0 }
    29% {stroke-dashoffset:3.52;opacity:.32 }
    63% {stroke-dashoffset:0;opacity:1 }
  }
  .part3 { transform-origin: 12px 12px; stroke-dasharray: 68.31; animation: part3 var(--beat); }
  @keyframes part3 {
    0%, 15%, 69%, 100% {stroke-dashoffset:0 }
    29% {stroke-dashoffset:60.12;opacity:.32 }
    63% {stroke-dashoffset:0;opacity:1 }
  }
  .part4 { transform-origin: 12px 9px; stroke-dasharray: 19; animation: part4 var(--beat); }
  @keyframes part4 {
    0%, 14%, 68%, 100% {stroke-dashoffset:0 }
    28% {stroke-dashoffset:16.72;opacity:.32 }
    62% {stroke-dashoffset:0;opacity:1 }
  }
  .trace-calendar-check { stroke-dasharray: 5.04 20; animation: trace-calendar-check var(--beat); }
  @keyframes trace-calendar-check {
    0%, 12% {stroke-dashoffset:6.04;opacity:0 }
    18% {opacity:.9 }
    48% {stroke-dashoffset:-18;opacity:.65 }
    54%,100% {stroke-dashoffset:-20;opacity:0 }
  }
  .part5 { transform-origin: 12px 15px; stroke-dasharray: 9.49; animation: part5 var(--beat); }
  @keyframes part5 {
    0%, 16%, 70%, 100% {stroke-dashoffset:0 }
    30% {stroke-dashoffset:8.35;opacity:.32 }
    64% {stroke-dashoffset:0;opacity:1 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="part1" d="M8 2v3" />
      <path class="part2" d="M16 2v3" />
      <rect class="part3 wash" x="3" y="3" width="18" height="18" rx="2" />
      <g class="part4">
        <path d="M3 9h18" />
        <path class="trace-calendar-check tracer" d="M3 9h18" />
      </g>
      <path class="part5" d="m9 15 2 2 4-4" />
    </svg>
  )
}
