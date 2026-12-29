// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    14% { transform: scale(.8) rotate(-7deg); }
    28% { transform: scale(1.1) rotate(4deg); }
    54% { transform: none; }
  }
  .echo { transform-origin: 12px 12px; animation: echo var(--beat); }
  @keyframes echo {
    0%, 16% {opacity:0;transform:scale(.38) }
    31% {opacity:.74 }
    67%, 100% {opacity:0;transform:scale(1.38) }
  }
  .part1 { transform-origin: 12px 14px; animation: part1 var(--beat); }
  @keyframes part1 {
    16% { transform: none; }
    37% { transform: translateX(0px) translateY(0.65px); }
    47% { transform: translateX(0px) translateY(0.65px); }
    82% { transform: none; }
  }
  .part2 { transform-origin: 12px 16px; animation: part2 var(--beat); }
  @keyframes part2 {
    16% { transform: none; }
    37% { transform: translateX(0px) translateY(1.3px); }
    47% { transform: translateX(0px) translateY(1.3px); }
    82% { transform: none; }
  }
  .part3 { transform-origin: 12px 4.5px; animation: part3 var(--beat); }
  @keyframes part3 {
    13% { transform: none; }
    34% { transform: translateX(0px) translateY(-2.45px); }
    44% { transform: translateX(0px) translateY(-2.45px); }
    79% { transform: none; }
  }
  .part4 { transform-origin: 12px 9px; animation: part4 var(--beat); }
  @keyframes part4 {
    14% { transform: none; }
    35% { transform: translateX(0px) translateY(-0.98px); }
    45% { transform: translateX(0px) translateY(-0.98px); }
    80% { transform: none; }
  }
  .trace-gift { stroke-dasharray: 10 43.66; animation: trace-gift var(--beat); }
  @keyframes trace-gift {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    67% {stroke-dashoffset:-41.66;opacity:.65 }
    73%,100% {stroke-dashoffset:-43.66;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path class="part1" d="M12 7v14" />
        <path class="part2" d="M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" />
        <path class="part3" d="M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5" />
        <g class="part4">
          <rect class="wash" x="3" y="7" width="18" height="4" rx="1" />
          <rect class="trace-gift tracer" x="3" y="7" width="18" height="4" rx="1" />
        </g>
      </g>
      <path class="echo" d="M12 0v3m12 9h-3m-9 12v-3m-12-9h3M4 4l2 2m14-2-2 2M4 20l2-2m14 2-2-2" />
    </svg>
  )
}
