// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    9% { transform: none; }
    20% { transform: scale(.91); }
    33% { transform: scale(1.09); }
    51% { transform: none; }
  }
  .echo { transform-origin: 12px 12px; animation: echo var(--beat); }
  @keyframes echo {
    0%, 16% {opacity:0;transform:scale(.38) }
    31% {opacity:.74 }
    67%, 100% {opacity:0;transform:scale(1.38) }
  }
  .part1 { transform-origin: 12.01px 20px; animation: part1 var(--beat); }
  @keyframes part1 {
    0%,17%,79%,100% {fill:currentColor;fill-opacity:0 }
    39%,51% {fill:currentColor;fill-opacity:.35 }
  }
  .part2 { transform-origin: 12px 6.91px; animation: part2 var(--beat); }
  @keyframes part2 {
    0%, 39%, 90%,100% {opacity:1 }
    47% {opacity:.1 }
    59% {opacity:1 }
  }
  .trace-wifi { stroke-dasharray: 6.13 23.89; animation: trace-wifi var(--beat); }
  @keyframes trace-wifi {
    0%, 12% {stroke-dashoffset:7.13;opacity:0 }
    18% {opacity:.9 }
    51% {stroke-dashoffset:-21.89;opacity:.65 }
    57%,100% {stroke-dashoffset:-23.89;opacity:0 }
  }
  .part3 { transform-origin: 12px 11.43px; animation: part3 var(--beat); }
  @keyframes part3 {
    0%, 26%, 90%,100% {opacity:1 }
    34% {opacity:.1 }
    46% {opacity:1 }
  }
  .part4 { transform-origin: 12px 15.71px; animation: part4 var(--beat); }
  @keyframes part4 {
    0%, 13%, 90%,100% {opacity:1 }
    21% {opacity:.1 }
    33% {opacity:1 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path class="part1" d="M12 20h.01" />
        <g class="part2">
          <path d="M2 8.82a15 15 0 0 1 20 0" />
          <path class="trace-wifi tracer" d="M2 8.82a15 15 0 0 1 20 0" />
        </g>
        <path class="part3" d="M5 12.859a10 10 0 0 1 14 0" />
        <path class="part4" d="M8.5 16.429a5 5 0 0 1 7 0" />
      </g>
      <circle class="echo" cx="12" cy="12" r="10.5" stroke-width="1.1" />
    </svg>
  )
}
