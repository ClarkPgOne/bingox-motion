// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 17px; animation: gesture var(--beat); }
  @keyframes gesture {
    12% { transform: scale(.77, .88); }
    34% { transform: scale(1.1, 1.03); }
    48% { transform: scale(1, 1); }
    67% { transform: none; }
  }
  .part1 { transform-origin: 12px 13px; animation: part1 var(--beat); }
  @keyframes part1 {
    15% { transform: none; }
    36% { transform: scale(1.08, .72); }
    44% { transform: scale(1.08, .72); }
    80% { transform: none; }
  }
  .trace-book-open { stroke-dasharray: 10 73.11; animation: trace-book-open var(--beat); }
  @keyframes trace-book-open {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-71.11;opacity:.65 }
    80%,100% {stroke-dashoffset:-73.11;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path class="part1" d="M12 5v16" />
        <path
          class="wash"
          d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z"
        />
        <path
          class="trace-book-open tracer"
          d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z"
        />
      </g>
    </svg>
  )
}
