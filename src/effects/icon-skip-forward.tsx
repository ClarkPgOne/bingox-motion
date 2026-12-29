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
  .trace-skip-forward { stroke-dasharray: 10 49.89; animation: trace-skip-forward var(--beat); }
  @keyframes trace-skip-forward {
    0%, 11% {stroke-dashoffset:11;opacity:0 }
    17% {opacity:.9 }
    71% {stroke-dashoffset:-47.89;opacity:.65 }
    77%,100% {stroke-dashoffset:-49.89;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M21 4v16" />
        <path
          class="wash"
          d="M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"
        />
        <path
          class="trace-skip-forward tracer"
          d="M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"
        />
      </g>
    </svg>
  )
}
