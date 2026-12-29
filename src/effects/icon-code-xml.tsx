// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    12% { transform: none; }
    38% { transform: scale(1.08); }
    62% { transform: scale(1.08); }
    80% { transform: none; }
  }
  .part1 { transform-origin: 20px 12px; animation: part1 var(--beat); }
  @keyframes part1 {
    19% { transform: none; }
    40% { transform: translateX(2.6px) translateY(0px); }
    50% { transform: translateX(2.6px) translateY(0px); }
    85% { transform: none; }
  }
  .part2 { transform-origin: 4px 12px; animation: part2 var(--beat); }
  @keyframes part2 {
    11% { transform: none; }
    32% { transform: translateX(-2.6px) translateY(0px); }
    42% { transform: translateX(-2.6px) translateY(0px); }
    77% { transform: none; }
  }
  .trace-code-xml { stroke-dasharray: 4.69 18.76; animation: trace-code-xml var(--beat); }
  @keyframes trace-code-xml {
    0%, 12% {stroke-dashoffset:5.69;opacity:0 }
    18% {opacity:.9 }
    47% {stroke-dashoffset:-16.76;opacity:.65 }
    53%,100% {stroke-dashoffset:-18.76;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path class="part1" d="m18 16 4-4-4-4" />
        <path class="part2" d="m6 8-4 4 4 4" />
        <path d="m14.5 4-5 16" />
        <path class="trace-code-xml tracer" d="m14.5 4-5 16" />
      </g>
    </svg>
  )
}
