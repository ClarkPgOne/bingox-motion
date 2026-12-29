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
  .trace-trending-up { stroke-dasharray: 7.92 30.28; animation: trace-trending-up var(--beat); }
  @keyframes trace-trending-up {
    0%, 12% {stroke-dashoffset:8.92;opacity:0 }
    18% {opacity:.9 }
    56% {stroke-dashoffset:-28.28;opacity:.65 }
    62%,100% {stroke-dashoffset:-30.28;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M16 7h6v6" />
        <path d="m22 7-8.5 8.5-5-5L2 17" />
        <path class="trace-trending-up tracer" d="m22 7-8.5 8.5-5-5L2 17" />
      </g>
    </svg>
  )
}
