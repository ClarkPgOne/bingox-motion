// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    10% { transform: scale(.93); }
    42% { transform: scale(1.12); }
    64% { transform: scale(.98); }
    79% { transform: none; }
  }
  .part1 { transform-origin: 6px 12px; animation: part1 var(--beat); }
  @keyframes part1 {
    12% { transform: none; }
    33% { transform: translateX(-1.95px) translateY(0px); }
    43% { transform: translateX(-1.95px) translateY(0px); }
    78% { transform: none; }
  }
  .trace-align-horizontal-space-between { stroke-dasharray: 9.89 37.31; animation: trace-align-horizontal-space-between var(--beat); }
  @keyframes trace-align-horizontal-space-between {
    0%, 9% {stroke-dashoffset:10.89;opacity:0 }
    15% {opacity:.9 }
    59% {stroke-dashoffset:-35.31;opacity:.65 }
    65%,100% {stroke-dashoffset:-37.31;opacity:0 }
  }
  .part2 { transform-origin: 18px 12px; animation: part2 var(--beat); }
  @keyframes part2 {
    18% { transform: none; }
    39% { transform: translateX(1.95px) translateY(0px); }
    49% { transform: translateX(1.95px) translateY(0px); }
    84% { transform: none; }
  }
  .part3 { transform-origin: 3px 12px; animation: part3 var(--beat); }
  @keyframes part3 {
    11% { transform: none; }
    32% { transform: translateX(-2.93px) translateY(0px); }
    42% { transform: translateX(-2.93px) translateY(0px); }
    77% { transform: none; }
  }
  .part4 { transform-origin: 21px 12px; animation: part4 var(--beat); }
  @keyframes part4 {
    19% { transform: none; }
    40% { transform: translateX(2.93px) translateY(0px); }
    50% { transform: translateX(2.93px) translateY(0px); }
    85% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <g class="part1">
          <rect class="wash" width="6" height="14" x="3" y="5" rx="2" />
          <rect
            class="trace-align-horizontal-space-between tracer"
            width="6"
            height="14"
            x="3"
            y="5"
            rx="2"
          />
        </g>
        <rect class="part2" width="6" height="10" x="15" y="7" rx="2" />
        <path class="part3" d="M3 2v20" />
        <path class="part4" d="M21 2v20" />
      </g>
    </svg>
  )
}
