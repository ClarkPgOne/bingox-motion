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
  .trace-megaphone { stroke-dasharray: 10 58.78; animation: trace-megaphone var(--beat); }
  @keyframes trace-megaphone {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-56.78;opacity:.65 }
    80%,100% {stroke-dashoffset:-58.78;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path
          class="wash"
          d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"
        />
        <path
          class="trace-megaphone tracer"
          d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"
        />
        <path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" />
        <path d="M8 6v8" />
      </g>
    </svg>
  )
}
