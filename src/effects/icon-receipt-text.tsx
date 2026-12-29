// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 10.5px 16px; stroke-dasharray: 6; animation: part1 var(--beat); }
  @keyframes part1 {
    0%, 28%, 82%, 100% {stroke-dashoffset:0 }
    42% {stroke-dashoffset:5.28;opacity:.32 }
    76% {stroke-dashoffset:0;opacity:1 }
  }
  .part2 { transform-origin: 11px 8px; stroke-dasharray: 7; animation: part2 var(--beat); }
  @keyframes part2 {
    0%, 15%, 69%, 100% {stroke-dashoffset:0 }
    29% {stroke-dashoffset:6.16;opacity:.32 }
    63% {stroke-dashoffset:0;opacity:1 }
  }
  .part3 { transform-origin: 12px 12px; stroke-dasharray: 9; animation: part3 var(--beat); }
  @keyframes part3 {
    0%, 21%, 75%, 100% {stroke-dashoffset:0 }
    35% {stroke-dashoffset:7.92;opacity:.32 }
    69% {stroke-dashoffset:0;opacity:1 }
  }
  .trace-receipt-text { stroke-dasharray: 2.24 10; animation: trace-receipt-text var(--beat); }
  @keyframes trace-receipt-text {
    0%, 12% {stroke-dashoffset:3.24;opacity:0 }
    18% {opacity:.9 }
    39% {stroke-dashoffset:-8;opacity:.65 }
    45%,100% {stroke-dashoffset:-10;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="part1" d="M13 16H8" />
      <path class="part2" d="M14 8H8" />
      <g class="part3">
        <path d="M16 12H8" />
        <path class="trace-receipt-text tracer" d="M16 12H8" />
      </g>
      <path
        class="wash"
        d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"
      />
    </svg>
  )
}
