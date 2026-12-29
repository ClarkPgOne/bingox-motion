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
  .trace-sun { stroke-dasharray: 6.86 26.49; animation: trace-sun var(--beat); }
  @keyframes trace-sun {
    0%, 12% {stroke-dashoffset:7.86;opacity:0 }
    18% {opacity:.9 }
    53% {stroke-dashoffset:-24.49;opacity:.65 }
    59%,100% {stroke-dashoffset:-26.49;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <circle class="wash" cx="12" cy="12" r="4" />
        <circle class="trace-sun tracer" cx="12" cy="12" r="4" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="m4.93 4.93 1.41 1.41" />
        <path d="m17.66 17.66 1.41 1.41" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="m6.34 17.66-1.41 1.41" />
        <path d="m19.07 4.93-1.41 1.41" />
      </g>
    </svg>
  )
}
