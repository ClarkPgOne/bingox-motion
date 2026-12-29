// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 12px 12px; stroke-dasharray: 63.43; animation: part1 var(--beat); }
  @keyframes part1 {
    0%, 15%, 69%, 100% {stroke-dashoffset:0 }
    29% {stroke-dashoffset:55.82;opacity:.32 }
    63% {stroke-dashoffset:0;opacity:1 }
  }
  .trace-bluetooth { stroke-dasharray: 10 64.43; animation: trace-bluetooth var(--beat); }
  @keyframes trace-bluetooth {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-62.43;opacity:.65 }
    80%,100% {stroke-dashoffset:-64.43;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="part1">
        <path d="m7 7 10 10-5 5V2l5 5L7 17" />
        <path class="trace-bluetooth tracer" d="m7 7 10 10-5 5V2l5 5L7 17" />
      </g>
    </svg>
  )
}
