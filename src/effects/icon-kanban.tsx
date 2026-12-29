// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 5px 3px; animation: part1 var(--beat); }
  @keyframes part1 {
    11% { transform: none; }
    23% { transform: scale(1, .15); }
    50% { transform: scale(1, 1.08); }
    62% { transform: none; }
  }
  .part2 { transform-origin: 12px 3px; animation: part2 var(--beat); }
  @keyframes part2 {
    14% { transform: none; }
    26% { transform: scale(1, .15); }
    53% { transform: scale(1, 1.08); }
    65% { transform: none; }
  }
  .part3 { transform-origin: 19px 3px; animation: part3 var(--beat); }
  @keyframes part3 {
    18% { transform: none; }
    30% { transform: scale(1, .15); }
    57% { transform: scale(1, 1.08); }
    69% { transform: none; }
  }
  .trace-kanban { stroke-dasharray: 5.04 20; animation: trace-kanban var(--beat); }
  @keyframes trace-kanban {
    0%, 16% {stroke-dashoffset:6.04;opacity:0 }
    22% {opacity:.9 }
    52% {stroke-dashoffset:-18;opacity:.65 }
    58%,100% {stroke-dashoffset:-20;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="part1" d="M5 3v14" />
      <path class="part2" d="M12 3v8" />
      <g class="part3">
        <path d="M19 3v18" />
        <path class="trace-kanban tracer" d="M19 3v18" />
      </g>
    </svg>
  )
}
