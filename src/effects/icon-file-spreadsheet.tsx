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
  .trace-file-spreadsheet { stroke-dasharray: 3.24 13.57; animation: trace-file-spreadsheet var(--beat); }
  @keyframes trace-file-spreadsheet {
    0%, 15% {stroke-dashoffset:4.24;opacity:0 }
    21% {opacity:.9 }
    45% {stroke-dashoffset:-11.57;opacity:.65 }
    51%,100% {stroke-dashoffset:-13.57;opacity:0 }
  }
  .part3 { transform-origin: 9px 13px; stroke-dasharray: 3; animation: part3 var(--beat); }
  @keyframes part3 {
    0%, 23%, 77%, 100% {stroke-dashoffset:0 }
    37% {stroke-dashoffset:2.64;opacity:.32 }
    71% {stroke-dashoffset:0;opacity:1 }
  }
  .part4 { transform-origin: 15px 13px; stroke-dasharray: 3; animation: part4 var(--beat); }
  @keyframes part4 {
    0%, 23%, 77%, 100% {stroke-dashoffset:0 }
    37% {stroke-dashoffset:2.64;opacity:.32 }
    71% {stroke-dashoffset:0;opacity:1 }
  }
  .part5 { transform-origin: 9px 17px; stroke-dasharray: 3; animation: part5 var(--beat); }
  @keyframes part5 {
    0%, 29%, 83%, 100% {stroke-dashoffset:0 }
    43% {stroke-dashoffset:2.64;opacity:.32 }
    77% {stroke-dashoffset:0;opacity:1 }
  }
  .part6 { transform-origin: 15px 17px; stroke-dasharray: 3; animation: part6 var(--beat); }
  @keyframes part6 {
    0%, 29%, 83%, 100% {stroke-dashoffset:0 }
    43% {stroke-dashoffset:2.64;opacity:.32 }
    77% {stroke-dashoffset:0;opacity:1 }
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
        <path class="trace-file-spreadsheet tracer" d="M14 2v5a1 1 0 0 0 1 1h5" />
      </g>
      <path class="part3" d="M8 13h2" />
      <path class="part4" d="M14 13h2" />
      <path class="part5" d="M8 17h2" />
      <path class="part6" d="M14 17h2" />
    </svg>
  )
}
