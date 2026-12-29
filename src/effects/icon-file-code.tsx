// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part2 { transform-origin: 17px 5px; stroke-dasharray: 12.57; animation: part2 var(--beat); }
  @keyframes part2 {
    0%, 10%, 64%, 100% {stroke-dashoffset:0 }
    24% {stroke-dashoffset:11.06;opacity:.32 }
    58% {stroke-dashoffset:0;opacity:1 }
  }
  .trace-file-code { stroke-dasharray: 3.24 13.57; animation: trace-file-code var(--beat); }
  @keyframes trace-file-code {
    0%, 15% {stroke-dashoffset:4.24;opacity:0 }
    21% {opacity:.9 }
    45% {stroke-dashoffset:-11.57;opacity:.65 }
    51%,100% {stroke-dashoffset:-13.57;opacity:0 }
  }
  .part3 { transform-origin: 9px 15px; stroke-dasharray: 7.4; animation: part3 var(--beat); }
  @keyframes part3 {
    0%, 26%, 80%, 100% {stroke-dashoffset:0 }
    40% {stroke-dashoffset:6.51;opacity:.32 }
    74% {stroke-dashoffset:0;opacity:1 }
  }
  .part4 { transform-origin: 15px 15px; stroke-dasharray: 7.4; animation: part4 var(--beat); }
  @keyframes part4 {
    0%, 26%, 80%, 100% {stroke-dashoffset:0 }
    40% {stroke-dashoffset:6.51;opacity:.32 }
    74% {stroke-dashoffset:0;opacity:1 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path
        class="wash"
        d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"
      />
      <g class="part2">
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        <path class="trace-file-code tracer" d="M14 2v5a1 1 0 0 0 1 1h5" />
      </g>
      <path class="part3" d="M10 12.5 8 15l2 2.5" />
      <path class="part4" d="m14 12.5 2 2.5-2 2.5" />
    </svg>
  )
}
