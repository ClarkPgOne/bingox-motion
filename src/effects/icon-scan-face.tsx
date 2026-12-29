// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    10% { transform: none; }
    43% { transform: scale(1.04); }
    74% { transform: none; }
  }
  .beam { animation: beam var(--beat); }
  @keyframes beam {
    0%, 10%, 79%, 100% {opacity:0 }
    20%, 65% {opacity:1 }
    10% {transform:translateY(-9px) }
    79% {transform:translateY(9px) }
  }
  .trace-scan-face { stroke-dasharray: 2 9.14; animation: trace-scan-face var(--beat); }
  @keyframes trace-scan-face {
    0%, 16% {stroke-dashoffset:3;opacity:0 }
    22% {opacity:.9 }
    43% {stroke-dashoffset:-7.14;opacity:.65 }
    49%,100% {stroke-dashoffset:-9.14;opacity:0 }
  }
  .part5 { transform-origin: 12px 15px; animation: part5 var(--beat); }
  @keyframes part5 {
    32% { transform: scale(.5, .15); }
    54% { transform: scale(1.1, 1.1); }
    67% { transform: none; }
  }
  .part6 { transform-origin: 9.01px 9px; animation: part6 var(--beat); }
  @keyframes part6 {
    21%,47% {opacity:1 }
    32% {opacity:0 }
  }
  .part7 { transform-origin: 15.01px 9px; animation: part7 var(--beat); }
  @keyframes part7 {
    21%,47% {opacity:1 }
    32% {opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M3 7V5a2 2 0 0 1 2-2h2" />
        <path d="M17 3h2a2 2 0 0 1 2 2v2" />
        <path class="trace-scan-face tracer" d="M17 3h2a2 2 0 0 1 2 2v2" />
        <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
        <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
        <path class="part5" d="M8 14s1.5 2 4 2 4-2 4-2" />
        <path class="part6" d="M9 9h.01" />
        <path class="part7" d="M15 9h.01" />
      </g>
      <path class="beam" d="M1 12h22" stroke-width="1.25" />
    </svg>
  )
}
