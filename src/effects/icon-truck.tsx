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
  .trace-truck { stroke-dasharray: 10 42.86; animation: trace-truck var(--beat); }
  @keyframes trace-truck {
    0%, 10% {stroke-dashoffset:11;opacity:0 }
    16% {opacity:.9 }
    64% {stroke-dashoffset:-40.86;opacity:.65 }
    70%,100% {stroke-dashoffset:-42.86;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
        <path class="trace-truck tracer" d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
        <path d="M15 18H9" />
        <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
        <circle cx="17" cy="18" r="2" />
        <circle cx="7" cy="18" r="2" />
      </g>
    </svg>
  )
}
