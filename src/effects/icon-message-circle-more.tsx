// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 12px 12px; animation: part1 var(--beat); }
  @keyframes part1 {
    15% { transform: none; }
    31% { transform: translateY(-3.2px); }
    47% { transform: translateY(1.15px); }
    65% { transform: none; }
  }
  .trace-message-circle-more { stroke-dasharray: 10 69.34; animation: trace-message-circle-more var(--beat); }
  @keyframes trace-message-circle-more {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-67.34;opacity:.65 }
    80%,100% {stroke-dashoffset:-69.34;opacity:0 }
  }
  .part2 { transform-origin: 8.01px 12px; animation: part2 var(--beat); }
  @keyframes part2 {
    13% { transform: none; }
    29% { transform: translateY(-1.3px); }
    45% { transform: translateY(1.15px); }
    63% { transform: none; }
  }
  .part3 { transform-origin: 12.01px 12px; animation: part3 var(--beat); }
  @keyframes part3 {
    15% { transform: none; }
    31% { transform: translateY(-1.3px); }
    47% { transform: translateY(1.15px); }
    65% { transform: none; }
  }
  .part4 { transform-origin: 16.01px 12px; animation: part4 var(--beat); }
  @keyframes part4 {
    17% { transform: none; }
    33% { transform: translateY(-1.3px); }
    49% { transform: translateY(1.15px); }
    67% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="part1">
        <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
        <path
          class="trace-message-circle-more tracer"
          d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"
        />
      </g>
      <path class="part2" d="M8 12h.01" />
      <path class="part3" d="M12 12h.01" />
      <path class="part4" d="M16 12h.01" />
    </svg>
  )
}
