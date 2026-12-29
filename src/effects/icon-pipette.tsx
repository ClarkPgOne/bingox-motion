// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    18% { transform: translateY(-2px) rotate(-7deg); }
    41% { transform: translateX(2px) translateY(3px) rotate(9deg); }
    55% { transform: translateY(1px) rotate(-2deg); }
    81% { transform: none; }
  }
  .trace-pipette { stroke-dasharray: 10 38.12; animation: trace-pipette var(--beat); }
  @keyframes trace-pipette {
    0%, 15% {stroke-dashoffset:11;opacity:0 }
    21% {opacity:.9 }
    65% {stroke-dashoffset:-36.12;opacity:.65 }
    71%,100% {stroke-dashoffset:-38.12;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="m12 9-8.414 8.414A2 2 0 0 0 3 18.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 3.828 21h1.344a2 2 0 0 0 1.414-.586L15 12" />
        <path
          class="wash"
          d="m18 9 .4.4a1 1 0 1 1-3 3l-3.8-3.8a1 1 0 1 1 3-3l.4.4 3.4-3.4a1 1 0 1 1 3 3z"
        />
        <path
          class="trace-pipette tracer"
          d="m18 9 .4.4a1 1 0 1 1-3 3l-3.8-3.8a1 1 0 1 1 3-3l.4.4 3.4-3.4a1 1 0 1 1 3 3z"
        />
        <path d="m2 22 .414-.414" />
      </g>
    </svg>
  )
}
