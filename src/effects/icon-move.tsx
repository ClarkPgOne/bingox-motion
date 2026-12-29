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
  .trace-move { stroke-dasharray: 5.6 22; animation: trace-move var(--beat); }
  @keyframes trace-move {
    0%, 12% {stroke-dashoffset:6.6;opacity:0 }
    18% {opacity:.9 }
    49% {stroke-dashoffset:-20;opacity:.65 }
    55%,100% {stroke-dashoffset:-22;opacity:0 }
  }
  .part2 { transform-origin: 12px 20.5px; animation: part2 var(--beat); }
  @keyframes part2 {
    17% { transform: none; }
    38% { transform: translateX(0px) translateY(2.77px); }
    48% { transform: translateX(0px) translateY(2.77px); }
    83% { transform: none; }
  }
  .part3 { transform-origin: 20.5px 12px; animation: part3 var(--beat); }
  @keyframes part3 {
    19% { transform: none; }
    40% { transform: translateX(2.77px) translateY(0px); }
    50% { transform: translateX(2.77px) translateY(0px); }
    85% { transform: none; }
  }
  .part5 { transform-origin: 3.5px 12px; animation: part5 var(--beat); }
  @keyframes part5 {
    11% { transform: none; }
    32% { transform: translateX(-2.77px) translateY(0px); }
    42% { transform: translateX(-2.77px) translateY(0px); }
    77% { transform: none; }
  }
  .part6 { transform-origin: 12px 3.5px; animation: part6 var(--beat); }
  @keyframes part6 {
    13% { transform: none; }
    34% { transform: translateX(0px) translateY(-2.77px); }
    44% { transform: translateX(0px) translateY(-2.77px); }
    79% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M12 2v20" />
        <path class="trace-move tracer" d="M12 2v20" />
        <path class="part2" d="m15 19-3 3-3-3" />
        <path class="part3" d="m19 9 3 3-3 3" />
        <path d="M2 12h20" />
        <path class="part5" d="m5 9-3 3 3 3" />
        <path class="part6" d="m9 5 3-3 3 3" />
      </g>
    </svg>
  )
}
