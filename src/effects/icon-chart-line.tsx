// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 12px 12px; stroke-dasharray: 36.14; animation: part1 var(--beat); }
  @keyframes part1 {
    0%, 15%, 69%, 100% {stroke-dashoffset:0 }
    29% {stroke-dashoffset:31.8;opacity:.32 }
    63% {stroke-dashoffset:0;opacity:1 }
  }
  .part2 { transform-origin: 13px 11.5px; stroke-dasharray: 17.97; animation: part2 var(--beat); }
  @keyframes part2 {
    0%, 15%, 69%, 100% {stroke-dashoffset:0 }
    29% {stroke-dashoffset:15.81;opacity:.32 }
    63% {stroke-dashoffset:0;opacity:1 }
  }
  .trace-chart-line { stroke-dasharray: 4.75 18.97; animation: trace-chart-line var(--beat); }
  @keyframes trace-chart-line {
    0%, 13% {stroke-dashoffset:5.75;opacity:0 }
    19% {opacity:.9 }
    48% {stroke-dashoffset:-16.97;opacity:.65 }
    54%,100% {stroke-dashoffset:-18.97;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="part1" d="M3 3v16a2 2 0 0 0 2 2h16" />
      <g class="part2">
        <path d="m19 9-5 5-4-4-3 3" />
        <path class="trace-chart-line tracer" d="m19 9-5 5-4-4-3 3" />
      </g>
    </svg>
  )
}
