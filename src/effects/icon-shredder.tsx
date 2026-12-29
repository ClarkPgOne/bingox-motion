// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 20px; animation: gesture var(--beat); }
  @keyframes gesture {
    12% { transform: none; }
    33% { transform: scale(.76, .87) translateY(2px); }
    53% { transform: scale(1.08, 1.03); }
    75% { transform: none; }
  }
  .trace-shredder { stroke-dasharray: 9.52 36.01; animation: trace-shredder var(--beat); }
  @keyframes trace-shredder {
    0%, 12% {stroke-dashoffset:10.52;opacity:0 }
    18% {opacity:.9 }
    61% {stroke-dashoffset:-34.01;opacity:.65 }
    67%,100% {stroke-dashoffset:-36.01;opacity:0 }
  }
  .part2 { transform-origin: 17px 5px; animation: part2 var(--beat); }
  @keyframes part2 {
    16% { transform: none; }
    37% { transform: translateY(2px); }
    45% { transform: translateY(2px); }
    81% { transform: none; }
  }
  .part3 { transform-origin: 10px 19.5px; animation: part3 var(--beat); }
  @keyframes part3 {
    16% { transform: none; }
    37% { transform: translateY(2px); }
    45% { transform: translateY(2px); }
    81% { transform: none; }
  }
  .part4 { transform-origin: 14px 18px; animation: part4 var(--beat); }
  @keyframes part4 {
    18% { transform: none; }
    39% { transform: translateY(2px); }
    47% { transform: translateY(2px); }
    83% { transform: none; }
  }
  .part5 { transform-origin: 18px 18.5px; animation: part5 var(--beat); }
  @keyframes part5 {
    20% { transform: none; }
    41% { transform: translateY(2px); }
    49% { transform: translateY(2px); }
    85% { transform: none; }
  }
  .part6 { transform-origin: 12px 13px; animation: part6 var(--beat); }
  @keyframes part6 {
    15% { transform: none; }
    36% { transform: translateY(2px); }
    44% { transform: translateY(2px); }
    80% { transform: none; }
  }
  .part7 { transform-origin: 6px 18.5px; animation: part7 var(--beat); }
  @keyframes part7 {
    14% { transform: none; }
    35% { transform: translateY(2px); }
    43% { transform: translateY(2px); }
    79% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M4 13V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v5" />
        <path
          class="trace-shredder tracer"
          d="M4 13V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v5"
        />
        <path class="part2" d="M14 2v5a1 1 0 0 0 1 1h5" />
        <path class="part3" d="M10 22v-5" />
        <path class="part4" d="M14 19v-2" />
        <path class="part5" d="M18 20v-3" />
        <path class="part6" d="M2 13h20" />
        <path class="part7" d="M6 20v-3" />
      </g>
    </svg>
  )
}
