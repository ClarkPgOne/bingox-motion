// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 6px 18px; animation: gesture var(--beat); }
  @keyframes gesture {
    10% { transform: translateX(-2px) translateY(1px); }
    26% { transform: translateX(-1px) translateY(-1px) rotate(-8deg); }
    37% { transform: translateX(.5px) translateY(1px); }
    52% { transform: translateX(3px) translateY(-1px) rotate(6deg); }
    76% { transform: none; }
  }
  .mark { stroke-dasharray: 18; animation: mark var(--beat); }
  @keyframes mark {
    0%, 12% {stroke-dashoffset:18;opacity:0 }
    25%, 62% {opacity:1 }
    60% {stroke-dashoffset:0 }
    91%, 100% {stroke-dashoffset:-18;opacity:0 }
  }
  .trace-notebook-pen { stroke-dasharray: 10 54.23; animation: trace-notebook-pen var(--beat); }
  @keyframes trace-notebook-pen {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-52.23;opacity:.65 }
    80%,100% {stroke-dashoffset:-54.23;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" />
        <path
          class="trace-notebook-pen tracer"
          d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"
        />
        <path d="M2 6h4" />
        <path d="M2 10h4" />
        <path d="M2 14h4" />
        <path d="M2 18h4" />
        <path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
      </g>
      <path class="mark" d="M3 22q3-4 6-1t5 0l4-1" stroke-width="1.3" />
    </svg>
  )
}
