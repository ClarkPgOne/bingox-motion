// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 13px 17px; animation: part1 var(--beat); }
  @keyframes part1 {
    16% { transform: none; }
    28% { transform: scale(1, .15); }
    55% { transform: scale(1, 1.08); }
    67% { transform: none; }
  }
  .part2 { transform-origin: 18px 17px; animation: part2 var(--beat); }
  @keyframes part2 {
    18% { transform: none; }
    30% { transform: scale(1, .15); }
    57% { transform: scale(1, 1.08); }
    69% { transform: none; }
  }
  .trace-chart-column-increasing { stroke-dasharray: 9.84 37.14; animation: trace-chart-column-increasing var(--beat); }
  @keyframes trace-chart-column-increasing {
    0%, 12% {stroke-dashoffset:10.84;opacity:0 }
    18% {opacity:.9 }
    61% {stroke-dashoffset:-35.14;opacity:.65 }
    67%,100% {stroke-dashoffset:-37.14;opacity:0 }
  }
  .part4 { transform-origin: 8px 17px; animation: part4 var(--beat); }
  @keyframes part4 {
    14% { transform: none; }
    26% { transform: scale(1, .15); }
    53% { transform: scale(1, 1.08); }
    65% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="part1" d="M13 17V9" />
      <path class="part2" d="M18 17V5" />
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path class="trace-chart-column-increasing tracer" d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path class="part4" d="M8 17v-3" />
    </svg>
  )
}
