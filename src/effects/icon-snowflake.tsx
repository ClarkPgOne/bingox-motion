// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .flake { transform-origin: 12px 12px; animation: flake var(--beat); }
  @keyframes flake {
    12% { transform: translateY(-3px) rotate(-22deg); }
    42% { transform: translateX(2px) rotate(14deg); }
    73% { transform: translateY(3px) rotate(45deg); }
    95% { transform: none; }
  }
  .trace-snowflake { stroke-dasharray: 3 12.71; animation: trace-snowflake var(--beat); }
  @keyframes trace-snowflake {
    0%, 13% {stroke-dashoffset:4;opacity:0 }
    19% {opacity:.9 }
    43% {stroke-dashoffset:-10.71;opacity:.65 }
    49%,100% {stroke-dashoffset:-12.71;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="flake">
        <path d="m10 20-1.25-2.5L6 18" />
        <path d="M10 4 8.75 6.5 6 6" />
        <path d="m14 20 1.25-2.5L18 18" />
        <path d="m14 4 1.25 2.5L18 6" />
        <path d="m17 21-3-6h-4" />
        <path class="trace-snowflake tracer" d="m17 21-3-6h-4" />
        <path d="m17 3-3 6 1.5 3" />
        <path d="M2 12h6.5L10 9" />
        <path d="m20 10-1.5 2 1.5 2" />
        <path d="M22 12h-6.5L14 15" />
        <path d="m4 10 1.5 2L4 14" />
        <path d="m7 21 3-6-1.5-3" />
        <path d="m7 3 3 6h4" />
      </g>
    </svg>
  )
}
