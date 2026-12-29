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
  .part1 { transform-origin: 12.01px 7px; animation: part1 var(--beat); }
  @keyframes part1 {
    14% { transform: none; }
    35% { transform: translateY(-1.85px); }
    53% { transform: translateY(-1.85px); }
    84% { transform: none; }
  }
  .trace-layers { stroke-dasharray: 10 47.75; animation: trace-layers var(--beat); }
  @keyframes trace-layers {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    70% {stroke-dashoffset:-45.75;opacity:.65 }
    76%,100% {stroke-dashoffset:-47.75;opacity:0 }
  }
  .part2 { transform-origin: 12px 14.5px; animation: part2 var(--beat); }
  @keyframes part2 {
    16% { transform: none; }
    37% { transform: translateY(0.92px); }
    55% { transform: translateY(0.92px); }
    86% { transform: none; }
  }
  .part3 { transform-origin: 12px 19.5px; animation: part3 var(--beat); }
  @keyframes part3 {
    17% { transform: none; }
    38% { transform: translateY(2.77px); }
    56% { transform: translateY(2.77px); }
    87% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <g class="part1">
          <path
            class="wash"
            d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"
          />
          <path
            class="trace-layers tracer"
            d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"
          />
        </g>
        <path
          class="part2"
          d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"
        />
        <path
          class="part3"
          d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"
        />
      </g>
    </svg>
  )
}
