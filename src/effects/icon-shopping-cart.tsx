// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    16% { transform: translateX(-1.4px) translateY(0.0px); }
    37% { transform: translateX(3.5px) translateY(0.0px); }
    57% { transform: translateX(1.9px) translateY(0.0px); }
    79% { transform: none; }
  }
  .trace-shopping-cart { stroke-dasharray: 10 41.98; animation: trace-shopping-cart var(--beat); }
  @keyframes trace-shopping-cart {
    0%, 13% {stroke-dashoffset:11;opacity:0 }
    19% {opacity:.9 }
    66% {stroke-dashoffset:-39.98;opacity:.65 }
    72%,100% {stroke-dashoffset:-41.98;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18" />
        <path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25" />
        <path
          class="trace-shopping-cart tracer"
          d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25"
        />
        <circle cx="18" cy="20" r="2" />
        <circle cx="8" cy="20" r="2" />
      </g>
    </svg>
  )
}
