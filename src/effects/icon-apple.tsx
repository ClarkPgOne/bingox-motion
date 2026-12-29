// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 21px; animation: gesture var(--beat); }
  @keyframes gesture {
    12% { transform: none; }
    29% { transform: translateY(-3px); }
    43% { transform: scale(1.11, .76); }
    52% { transform: translateY(-.9px) scale(.98, 1.05); }
    65% { transform: none; }
  }
  .trace-apple { stroke-dasharray: 10 64.83; animation: trace-apple var(--beat); }
  @keyframes trace-apple {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-62.83;opacity:.65 }
    80%,100% {stroke-dashoffset:-64.83;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M12 6.528V3a1 1 0 0 1 1-1h0" />
        <path d="M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10 3 3 0 0 0 3.648.648 5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21" />
        <path
          class="trace-apple tracer"
          d="M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10 3 3 0 0 0 3.648.648 5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21"
        />
      </g>
    </svg>
  )
}
