// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .refresh { transform-origin: 12px 12px; animation: refresh var(--beat); }
  @keyframes refresh {
    12% { transform: rotate(-14deg); }
    42% { transform: rotate(145deg); }
    70% { transform: rotate(369deg); }
    85% { transform: rotate(360deg); }
    100% { transform: rotate(360deg); }
  }
  .trace-switch-camera { stroke-dasharray: 7.92 30.28; animation: trace-switch-camera var(--beat); }
  @keyframes trace-switch-camera {
    0%, 9% {stroke-dashoffset:8.92;opacity:0 }
    15% {opacity:.9 }
    53% {stroke-dashoffset:-28.28;opacity:.65 }
    59%,100% {stroke-dashoffset:-30.28;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="refresh">
        <path d="M11 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5" />
        <path class="trace-switch-camera tracer" d="M11 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5" />
      </g>
      <path class="refresh" d="M13 5h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5" />
      <circle cx="12" cy="12" r="3" />
      <path class="refresh" d="m18 22-3-3 3-3" />
      <path class="refresh" d="m6 2 3 3-3 3" />
    </svg>
  )
}
