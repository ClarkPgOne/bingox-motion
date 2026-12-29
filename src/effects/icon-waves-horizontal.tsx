// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 12px 12px; animation: part1 var(--beat); }
  @keyframes part1 {
    15% { transform: none; }
    31% { transform: translateY(-1.68px); }
    47% { transform: translateY(1.15px); }
    65% { transform: none; }
  }
  .trace-waves-horizontal { stroke-dasharray: 6.15 23.96; animation: trace-waves-horizontal var(--beat); }
  @keyframes trace-waves-horizontal {
    0%, 12% {stroke-dashoffset:7.15;opacity:0 }
    18% {opacity:.9 }
    51% {stroke-dashoffset:-21.96;opacity:.65 }
    57%,100% {stroke-dashoffset:-23.96;opacity:0 }
  }
  .part2 { transform-origin: 12px 19px; animation: part2 var(--beat); }
  @keyframes part2 {
    17% { transform: none; }
    33% { transform: translateY(-1.68px); }
    49% { transform: translateY(1.15px); }
    67% { transform: none; }
  }
  .part3 { transform-origin: 12px 5px; animation: part3 var(--beat); }
  @keyframes part3 {
    13% { transform: none; }
    29% { transform: translateY(-1.68px); }
    45% { transform: translateY(1.15px); }
    63% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="part1">
        <path d="M2 12q2.5 2 5 0t5 0 5 0 5 0" />
        <path class="trace-waves-horizontal tracer" d="M2 12q2.5 2 5 0t5 0 5 0 5 0" />
      </g>
      <path class="part2" d="M2 19q2.5 2 5 0t5 0 5 0 5 0" />
      <path class="part3" d="M2 5q2.5 2 5 0t5 0 5 0 5 0" />
    </svg>
  )
}
