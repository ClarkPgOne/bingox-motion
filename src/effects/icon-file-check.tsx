// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 12px 12px; stroke-dasharray: 67.29; animation: part1 var(--beat); }
  @keyframes part1 {
    0%, 15%, 69%, 100% {stroke-dashoffset:0 }
    29% {stroke-dashoffset:59.21;opacity:.32 }
    63% {stroke-dashoffset:0;opacity:1 }
  }
  .part2 { transform-origin: 17px 5px; stroke-dasharray: 12.57; animation: part2 var(--beat); }
  @keyframes part2 {
    0%, 16%, 70%, 100% {stroke-dashoffset:0 }
    30% {stroke-dashoffset:11.06;opacity:.32 }
    64% {stroke-dashoffset:0;opacity:1 }
  }
  .trace-file-check { stroke-dasharray: 3.24 13.57; animation: trace-file-check var(--beat); }
  @keyframes trace-file-check {
    0%, 15% {stroke-dashoffset:4.24;opacity:0 }
    21% {opacity:.9 }
    45% {stroke-dashoffset:-11.57;opacity:.65 }
    51%,100% {stroke-dashoffset:-13.57;opacity:0 }
  }
  .part3 { transform-origin: 12px 15px; stroke-dasharray: 9.49; animation: part3 var(--beat); }
  @keyframes part3 {
    0%, 16%, 70%, 100% {stroke-dashoffset:0 }
    30% {stroke-dashoffset:8.35;opacity:.32 }
    64% {stroke-dashoffset:0;opacity:1 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path
        class="part1 wash"
        d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"
      />
      <g class="part2">
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        <path class="trace-file-check tracer" d="M14 2v5a1 1 0 0 0 1 1h5" />
      </g>
      <path class="part3" d="m9 15 2 2 4-4" />
    </svg>
  )
}
