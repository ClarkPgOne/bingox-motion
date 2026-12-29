// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 16px 19px; stroke-dasharray: 9; animation: part1 var(--beat); }
  @keyframes part1 {
    0%, 32%, 86%, 100% {stroke-dashoffset:0 }
    46% {stroke-dashoffset:7.92;opacity:.32 }
    80% {stroke-dashoffset:0;opacity:1 }
  }
  .trace-terminal { stroke-dasharray: 2.24 10; animation: trace-terminal var(--beat); }
  @keyframes trace-terminal {
    0%, 14% {stroke-dashoffset:3.24;opacity:0 }
    20% {opacity:.9 }
    41% {stroke-dashoffset:-8;opacity:.65 }
    47%,100% {stroke-dashoffset:-10;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="part1">
        <path d="M12 19h8" />
        <path class="trace-terminal tracer" d="M12 19h8" />
      </g>
      <path d="m4 17 6-6-6-6" />
    </svg>
  )
}
