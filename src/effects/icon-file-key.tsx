// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    14% { transform: rotate(-4deg); }
    34% { transform: rotate(17deg); }
    50% { transform: rotate(17deg); }
    70% { transform: rotate(-5deg); }
    87% { transform: none; }
  }
  .trace-file-key { stroke-dasharray: 10 49.5; animation: trace-file-key var(--beat); }
  @keyframes trace-file-key {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    71% {stroke-dashoffset:-47.5;opacity:.65 }
    77%,100% {stroke-dashoffset:-49.5;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        <path d="M4 12v6" />
        <path d="M4 14h2" />
        <path d="M9.65 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v4" />
        <path
          class="trace-file-key tracer"
          d="M9.65 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v4"
        />
        <circle cx="4" cy="20" r="2" />
      </g>
    </svg>
  )
}
