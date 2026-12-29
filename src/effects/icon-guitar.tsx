// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    9% { transform: none; }
    16% { transform: translateX(-2px) rotate(-6deg); }
    24% { transform: translateX(2px) rotate(6deg); }
    32% { transform: translateX(-1.5px) rotate(-4deg); }
    40% { transform: translateX(1px) rotate(3deg); }
    49% { transform: translateX(-.5px); }
    57% { transform: none; }
  }
  .trace-guitar { stroke-dasharray: 10 45.61; animation: trace-guitar var(--beat); }
  @keyframes trace-guitar {
    0%, 10% {stroke-dashoffset:11;opacity:0 }
    16% {opacity:.9 }
    66% {stroke-dashoffset:-43.61;opacity:.65 }
    72%,100% {stroke-dashoffset:-45.61;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="m11.9 12.1 4.514-4.514" />
        <path d="M20.1 2.3a1 1 0 0 0-1.4 0l-1.114 1.114A2 2 0 0 0 17 4.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 17.828 7h1.344a2 2 0 0 0 1.414-.586L21.7 5.3a1 1 0 0 0 0-1.4z" />
        <path d="m6 16 2 2" />
        <path
          class="wash"
          d="M8.23 9.85A3 3 0 0 1 11 8a5 5 0 0 1 5 5 3 3 0 0 1-1.85 2.77l-.92.38A2 2 0 0 0 12 18a4 4 0 0 1-4 4 6 6 0 0 1-6-6 4 4 0 0 1 4-4 2 2 0 0 0 1.85-1.23z"
        />
        <path
          class="trace-guitar tracer"
          d="M8.23 9.85A3 3 0 0 1 11 8a5 5 0 0 1 5 5 3 3 0 0 1-1.85 2.77l-.92.38A2 2 0 0 0 12 18a4 4 0 0 1-4 4 6 6 0 0 1-6-6 4 4 0 0 1 4-4 2 2 0 0 0 1.85-1.23z"
        />
      </g>
    </svg>
  )
}
