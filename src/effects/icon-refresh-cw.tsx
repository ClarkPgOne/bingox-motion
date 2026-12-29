// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    7% { transform: none; }
    84% { transform: rotate(360deg); }
    100% { transform: rotate(360deg); }
  }
  .trace-refresh-cw { stroke-dasharray: 6.94 26.79; animation: trace-refresh-cw var(--beat); }
  @keyframes trace-refresh-cw {
    0%, 12% {stroke-dashoffset:7.94;opacity:0 }
    18% {opacity:.9 }
    53% {stroke-dashoffset:-24.79;opacity:.65 }
    59%,100% {stroke-dashoffset:-26.79;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
        <path d="M21 3v5h-5" />
        <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
        <path class="trace-refresh-cw tracer" d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
        <path d="M8 16H3v5" />
      </g>
    </svg>
  )
}
