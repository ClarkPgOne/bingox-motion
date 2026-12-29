// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 10px 6px; animation: part1 var(--beat); }
  @keyframes part1 {
    14% { transform: none; }
    26% { transform: scale(.18, 1); }
    53% { transform: scale(1.08, 1); }
    65% { transform: none; }
  }
  .part2 { transform-origin: 12px 16px; animation: part2 var(--beat); }
  @keyframes part2 {
    18% { transform: none; }
    30% { transform: scale(.18, 1); }
    57% { transform: scale(1.08, 1); }
    69% { transform: none; }
  }
  .trace-chart-gantt { stroke-dasharray: 9.84 37.14; animation: trace-chart-gantt var(--beat); }
  @keyframes trace-chart-gantt {
    0%, 12% {stroke-dashoffset:10.84;opacity:0 }
    18% {opacity:.9 }
    61% {stroke-dashoffset:-35.14;opacity:.65 }
    67%,100% {stroke-dashoffset:-37.14;opacity:0 }
  }
  .part4 { transform-origin: 8px 11px; animation: part4 var(--beat); }
  @keyframes part4 {
    15% { transform: none; }
    27% { transform: scale(.18, 1); }
    54% { transform: scale(1.08, 1); }
    66% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="part1" d="M10 6h8" />
      <path class="part2" d="M12 16h6" />
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path class="trace-chart-gantt tracer" d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path class="part4" d="M8 11h7" />
    </svg>
  )
}
