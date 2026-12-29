// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 17px; animation: gesture var(--beat); }
  @keyframes gesture {
    12% { transform: scale(.77, .88); }
    34% { transform: scale(1.1, 1.03); }
    48% { transform: scale(1, 1); }
    67% { transform: none; }
  }
  .trace-map { stroke-dasharray: 10 69.01; animation: trace-map var(--beat); }
  @keyframes trace-map {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-67.01;opacity:.65 }
    80%,100% {stroke-dashoffset:-69.01;opacity:0 }
  }
  .part2 { transform-origin: 15px 13.26px; animation: part2 var(--beat); }
  @keyframes part2 {
    17% { transform: none; }
    38% { transform: scale(1.08, .72); }
    46% { transform: scale(1.08, .72); }
    82% { transform: none; }
  }
  .part3 { transform-origin: 9px 10.74px; animation: part3 var(--beat); }
  @keyframes part3 {
    13% { transform: none; }
    34% { transform: scale(1.08, .72); }
    42% { transform: scale(1.08, .72); }
    78% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path
          class="wash"
          d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"
        />
        <path
          class="trace-map tracer"
          d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"
        />
        <path class="part2" d="M15 5.764v15" />
        <path class="part3" d="M9 3.236v15" />
      </g>
    </svg>
  )
}
