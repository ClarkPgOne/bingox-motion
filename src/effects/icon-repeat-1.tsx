// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    8% { transform: none; }
    32% { transform: rotate(66deg); }
    64% { transform: rotate(316deg); }
    88% { transform: rotate(360deg); }
    100% { transform: rotate(360deg); }
  }
  .trace-repeat-1 { stroke-dasharray: 5.96 23.28; animation: trace-repeat-1 var(--beat); }
  @keyframes trace-repeat-1 {
    0%, 12% {stroke-dashoffset:6.96;opacity:0 }
    18% {opacity:.9 }
    50% {stroke-dashoffset:-21.28;opacity:.65 }
    56%,100% {stroke-dashoffset:-23.28;opacity:0 }
  }
  .part5 { transform-origin: 12px 12px; animation: part5 var(--beat); }
  @keyframes part5 {
    8% { transform: none; }
    32% { transform: rotate(-66deg); }
    64% { transform: rotate(-316deg); }
    88% { transform: rotate(-360deg); }
    100% { transform: rotate(-360deg); }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="m17 2 4 4-4 4" />
        <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
        <path d="m7 22-4-4 4-4" />
        <path d="M21 13v1a4 4 0 0 1-4 4H3" />
        <path class="trace-repeat-1 tracer" d="M21 13v1a4 4 0 0 1-4 4H3" />
        <path class="part5" d="M11 10h1v4" />
      </g>
    </svg>
  )
}
