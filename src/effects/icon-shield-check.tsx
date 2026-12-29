// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 12px 12px; stroke-dasharray: 59.75; animation: part1 var(--beat); }
  @keyframes part1 {
    0%, 15%, 69%, 100% {stroke-dashoffset:0 }
    29% {stroke-dashoffset:52.58;opacity:.32 }
    63% {stroke-dashoffset:0;opacity:1 }
  }
  .part2 { transform-origin: 12px 12px; stroke-dasharray: 9.49; animation: part2 var(--beat); }
  @keyframes part2 {
    0%, 15%, 69%, 100% {stroke-dashoffset:0 }
    29% {stroke-dashoffset:8.35;opacity:.32 }
    63% {stroke-dashoffset:0;opacity:1 }
  }
  .trace-shield-check { stroke-dasharray: 2.38 10.49; animation: trace-shield-check var(--beat); }
  @keyframes trace-shield-check {
    0%, 12% {stroke-dashoffset:3.38;opacity:0 }
    18% {opacity:.9 }
    40% {stroke-dashoffset:-8.49;opacity:.65 }
    46%,100% {stroke-dashoffset:-10.49;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path
        class="part1 wash"
        d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
      />
      <g class="part2">
        <path d="m9 12 2 2 4-4" />
        <path class="trace-shield-check tracer" d="m9 12 2 2 4-4" />
      </g>
    </svg>
  )
}
