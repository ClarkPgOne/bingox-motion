// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    8% { transform: none; }
    32% { transform: rotate(66deg); }
    64% { transform: rotate(316deg); }
    88% { transform: rotate(360deg); }
    100% { transform: rotate(360deg); }
  }
  .trace-webhook { stroke-dasharray: 6.34 24.65; animation: trace-webhook var(--beat); }
  @keyframes trace-webhook {
    0%, 11% {stroke-dashoffset:7.34;opacity:0 }
    17% {opacity:.9 }
    50% {stroke-dashoffset:-22.65;opacity:.65 }
    56%,100% {stroke-dashoffset:-24.65;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2" />
        <path d="m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06" />
        <path
          class="trace-webhook tracer"
          d="m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06"
        />
        <path d="m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8" />
      </g>
    </svg>
  )
}
