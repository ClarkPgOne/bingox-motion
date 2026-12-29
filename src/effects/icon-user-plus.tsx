// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    14% { transform: scale(.94); }
    29% { transform: scale(1.1); }
    47% { transform: none; }
  }
  .part1 { transform-origin: 9px 18px; animation: part1 var(--beat); }
  @keyframes part1 {
    15% { transform: none; }
    36% { transform: scale(1.22); }
    44% { transform: scale(1.22); }
    80% { transform: none; }
  }
  .part2 { transform-origin: 9px 7px; animation: part2 var(--beat); }
  @keyframes part2 {
    0%,12%,74%,100% {fill:currentColor;fill-opacity:0 }
    34%,46% {fill:currentColor;fill-opacity:.35 }
  }
  .trace-user-plus { stroke-dasharray: 6.86 26.49; animation: trace-user-plus var(--beat); }
  @keyframes trace-user-plus {
    0%, 10% {stroke-dashoffset:7.86;opacity:0 }
    16% {opacity:.9 }
    51% {stroke-dashoffset:-24.49;opacity:.65 }
    57%,100% {stroke-dashoffset:-26.49;opacity:0 }
  }
  .part3 { transform-origin: 19px 11px; animation: part3 var(--beat); }
  @keyframes part3 {
    18% { transform: none; }
    39% { transform: scale(1.22); }
    47% { transform: scale(1.22); }
    83% { transform: none; }
  }
  .part4 { transform-origin: 19px 11px; animation: part4 var(--beat); }
  @keyframes part4 {
    18% { transform: none; }
    39% { transform: scale(1.22); }
    47% { transform: scale(1.22); }
    83% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path class="part1" d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <g class="part2">
          <circle cx="9" cy="7" r="4" />
          <circle class="trace-user-plus tracer" cx="9" cy="7" r="4" />
        </g>
        <line class="part3" x1="19" x2="19" y1="8" y2="14" />
        <line class="part4" x1="22" x2="16" y1="11" y2="11" />
      </g>
    </svg>
  )
}
