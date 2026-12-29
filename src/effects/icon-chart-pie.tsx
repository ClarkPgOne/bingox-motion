// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    12% { transform: none; }
    38% { transform: scale(1.08); }
    62% { transform: scale(1.08); }
    80% { transform: none; }
  }
  .part1 { transform-origin: 16.98px 7.02px; animation: part1 var(--beat); }
  @keyframes part1 {
    16% { transform: none; }
    37% { transform: translateX(1.62px) translateY(-1.62px); }
    47% { transform: translateX(1.62px) translateY(-1.62px); }
    82% { transform: none; }
  }
  .part2 { transform-origin: 11.6px 12.41px; animation: part2 var(--beat); }
  @keyframes part2 {
    15% { transform: none; }
    36% { transform: translateX(-0.13px) translateY(0.13px); }
    46% { transform: translateX(-0.13px) translateY(0.13px); }
    81% { transform: none; }
  }
  .trace-chart-pie { stroke-dasharray: 10 41.01; animation: trace-chart-pie var(--beat); }
  @keyframes trace-chart-pie {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    65% {stroke-dashoffset:-39.01;opacity:.65 }
    71%,100% {stroke-dashoffset:-41.01;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path
          class="part1"
          d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"
        />
        <g class="part2">
          <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
          <path class="trace-chart-pie tracer" d="M21.21 15.89A10 10 0 1 1 8 2.83" />
        </g>
      </g>
    </svg>
  )
}
