// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 12px 17px; stroke-dasharray: 11; animation: part1 var(--beat); }
  @keyframes part1 {
    0%, 16%, 70%, 100% {stroke-dashoffset:0 }
    30% {stroke-dashoffset:9.68;opacity:.32 }
    64% {stroke-dashoffset:0;opacity:1 }
  }
  .part2 { transform-origin: 19px 17px; stroke-dasharray: 9.49; animation: part2 var(--beat); }
  @keyframes part2 {
    0%, 20%, 74%, 100% {stroke-dashoffset:0 }
    34% {stroke-dashoffset:8.35;opacity:.32 }
    68% {stroke-dashoffset:0;opacity:1 }
  }
  .part3 { transform-origin: 12px 12px; stroke-dasharray: 48.3; animation: part3 var(--beat); }
  @keyframes part3 {
    0%, 15%, 69%, 100% {stroke-dashoffset:0 }
    29% {stroke-dashoffset:42.5;opacity:.32 }
    63% {stroke-dashoffset:0;opacity:1 }
  }
  .part4 { transform-origin: 12px 9.5px; stroke-dasharray: 21.09; animation: part4 var(--beat); }
  @keyframes part4 {
    0%, 14%, 68%, 100% {stroke-dashoffset:0 }
    28% {stroke-dashoffset:18.56;opacity:.32 }
    62% {stroke-dashoffset:0;opacity:1 }
  }
  .trace-package-check { stroke-dasharray: 5.62 22.09; animation: trace-package-check var(--beat); }
  @keyframes trace-package-check {
    0%, 12% {stroke-dashoffset:6.62;opacity:0 }
    18% {opacity:.9 }
    49% {stroke-dashoffset:-20.09;opacity:.65 }
    55%,100% {stroke-dashoffset:-22.09;opacity:0 }
  }
  .part5 { transform-origin: 12px 6.84px; stroke-dasharray: 11.37; animation: part5 var(--beat); }
  @keyframes part5 {
    0%, 14%, 68%, 100% {stroke-dashoffset:0 }
    28% {stroke-dashoffset:10;opacity:.32 }
    62% {stroke-dashoffset:0;opacity:1 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="part1" d="M12 22V12" />
      <path class="part2" d="m16 17 2 2 4-4" />
      <path
        class="part3"
        d="M21 11.127V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.32-.753"
      />
      <g class="part4">
        <path d="M3.29 7 12 12l8.71-5" />
        <path class="trace-package-check tracer" d="M3.29 7 12 12l8.71-5" />
      </g>
      <path class="part5" d="m7.5 4.27 8.997 5.148" />
    </svg>
  )
}
