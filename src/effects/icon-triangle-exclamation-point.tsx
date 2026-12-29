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
  .trace-triangle-exclamation-point { stroke-dasharray: 10 62.86; animation: trace-triangle-exclamation-point var(--beat); }
  @keyframes trace-triangle-exclamation-point {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-60.86;opacity:.65 }
    80%,100% {stroke-dashoffset:-62.86;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
        <path
          class="trace-triangle-exclamation-point tracer"
          d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"
        />
        <path d="M12 9v4" />
        <path d="M12 17h.01" />
      </g>
    </svg>
  )
}
