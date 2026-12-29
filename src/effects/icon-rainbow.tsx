// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 12px 12px; stroke-dasharray: 32.42; animation: part1 var(--beat); }
  @keyframes part1 {
    0%, 15%, 69%, 100% {stroke-dashoffset:0 }
    29% {stroke-dashoffset:28.53;opacity:.32 }
    63% {stroke-dashoffset:0;opacity:1 }
  }
  .part2 { transform-origin: 12px 14px; stroke-dasharray: 19.85; animation: part2 var(--beat); }
  @keyframes part2 {
    0%, 16%, 70%, 100% {stroke-dashoffset:0 }
    30% {stroke-dashoffset:17.47;opacity:.32 }
    64% {stroke-dashoffset:0;opacity:1 }
  }
  .trace-rainbow { stroke-dasharray: 5.28 20.85; animation: trace-rainbow var(--beat); }
  @keyframes trace-rainbow {
    0%, 12% {stroke-dashoffset:6.28;opacity:0 }
    18% {opacity:.9 }
    48% {stroke-dashoffset:-18.85;opacity:.65 }
    54%,100% {stroke-dashoffset:-20.85;opacity:0 }
  }
  .part3 { transform-origin: 12px 16px; stroke-dasharray: 7.28; animation: part3 var(--beat); }
  @keyframes part3 {
    0%, 16%, 70%, 100% {stroke-dashoffset:0 }
    30% {stroke-dashoffset:6.41;opacity:.32 }
    64% {stroke-dashoffset:0;opacity:1 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="part1" d="M22 17a10 10 0 0 0-20 0" />
      <g class="part2">
        <path d="M6 17a6 6 0 0 1 12 0" />
        <path class="trace-rainbow tracer" d="M6 17a6 6 0 0 1 12 0" />
      </g>
      <path class="part3" d="M10 17a2 2 0 0 1 4 0" />
    </svg>
  )
}
