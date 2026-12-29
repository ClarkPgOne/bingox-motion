// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    10% { transform: none; }
    31% { transform: rotate(-5deg); }
    59% { transform: rotate(3deg); }
    81% { transform: none; }
  }
  .part1 { transform-origin: 12px 5px; animation: part1 var(--beat); }
  @keyframes part1 {
    13% { transform: none; }
    34% { transform: translateY(-2.59px); }
    52% { transform: translateY(-2.59px); }
    83% { transform: none; }
  }
  .part2 { transform-origin: 12px 13.5px; animation: part2 var(--beat); }
  @keyframes part2 {
    15% { transform: none; }
    36% { transform: translateY(0.55px); }
    54% { transform: translateY(0.55px); }
    85% { transform: none; }
  }
  .trace-database { stroke-dasharray: 10 50.05; animation: trace-database var(--beat); }
  @keyframes trace-database {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    72% {stroke-dashoffset:-48.05;opacity:.65 }
    78%,100% {stroke-dashoffset:-50.05;opacity:0 }
  }
  .part3 { transform-origin: 12px 13.5px; animation: part3 var(--beat); }
  @keyframes part3 {
    15% { transform: none; }
    36% { transform: translateY(0.55px); }
    54% { transform: translateY(0.55px); }
    85% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <ellipse class="part1" cx="12" cy="5" rx="9" ry="3" />
        <g class="part2">
          <path d="M3 5V19A9 3 0 0 0 21 19V5" />
          <path class="trace-database tracer" d="M3 5V19A9 3 0 0 0 21 19V5" />
        </g>
        <path class="part3" d="M3 12A9 3 0 0 0 21 12" />
      </g>
    </svg>
  )
}
