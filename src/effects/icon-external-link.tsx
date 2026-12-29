// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    15% { transform: translateX(-1.7px) translateY(1.7px) scale(.91); }
    37% { transform: translateX(3.5px) translateY(-3.5px) scale(1.06); }
    54% { transform: translateX(2px) translateY(-2px); }
    83% { transform: none; }
  }
  .trace-external-link { stroke-dasharray: 10 45.43; animation: trace-external-link var(--beat); }
  @keyframes trace-external-link {
    0%, 11% {stroke-dashoffset:11;opacity:0 }
    17% {opacity:.9 }
    67% {stroke-dashoffset:-43.43;opacity:.65 }
    73%,100% {stroke-dashoffset:-45.43;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M15 3h6v6" />
        <path d="M10 14 21 3" />
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        <path
          class="trace-external-link tracer"
          d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"
        />
      </g>
    </svg>
  )
}
