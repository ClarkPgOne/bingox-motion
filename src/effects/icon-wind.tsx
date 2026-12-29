// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 9px 18px; stroke-dasharray: 20.57; animation: part1 var(--beat); }
  @keyframes part1 {
    0%, 15%, 69%, 100% {stroke-dashoffset:0 }
    29% {stroke-dashoffset:18.1;opacity:.32 }
    63% {stroke-dashoffset:0;opacity:1 }
  }
  .trace-wind { stroke-dasharray: 5.48 21.57; animation: trace-wind var(--beat); }
  @keyframes trace-wind {
    0%, 10% {stroke-dashoffset:6.48;opacity:0 }
    16% {opacity:.9 }
    47% {stroke-dashoffset:-19.57;opacity:.65 }
    53%,100% {stroke-dashoffset:-21.57;opacity:0 }
  }
  .part2 { transform-origin: 12px 9.5px; stroke-dasharray: 28.67; animation: part2 var(--beat); }
  @keyframes part2 {
    0%, 14%, 68%, 100% {stroke-dashoffset:0 }
    28% {stroke-dashoffset:25.23;opacity:.32 }
    62% {stroke-dashoffset:0;opacity:1 }
  }
  .part3 { transform-origin: 7.5px 6px; stroke-dasharray: 17.57; animation: part3 var(--beat); }
  @keyframes part3 {
    0%, 11%, 65%, 100% {stroke-dashoffset:0 }
    25% {stroke-dashoffset:15.46;opacity:.32 }
    59% {stroke-dashoffset:0;opacity:1 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="part1">
        <path d="M12.8 19.6A2 2 0 1 0 14 16H2" />
        <path class="trace-wind tracer" d="M12.8 19.6A2 2 0 1 0 14 16H2" />
      </g>
      <path class="part2" d="M17.5 8a2.5 2.5 0 1 1 2 4H2" />
      <path class="part3" d="M9.8 4.4A2 2 0 1 1 11 8H2" />
    </svg>
  )
}
