// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 16px; animation: gesture var(--beat); }
  @keyframes gesture {
    19% { transform: rotate(-12deg); }
    40% { transform: rotate(10deg); }
    62% { transform: rotate(-6deg); }
    82% { transform: none; }
  }
  .trace-ship { stroke-dasharray: 9.61 36.32; animation: trace-ship var(--beat); }
  @keyframes trace-ship {
    0%, 12% {stroke-dashoffset:10.61;opacity:0 }
    18% {opacity:.9 }
    61% {stroke-dashoffset:-34.32;opacity:.65 }
    67%,100% {stroke-dashoffset:-36.32;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M12 2v2" />
        <path d="M12 9.189V13" />
        <path d="M19 12V6a2 2 0 00-2-2H7a2 2 0 00-2 2v6" />
        <path d="M19.38 19A11.6 11.6 0 0021 13l-8.188-3.639a2 2 0 00-1.624 0L3 13.001a11.6 11.6 0 002.81 7.76" />
        <path
          class="trace-ship tracer"
          d="M19.38 19A11.6 11.6 0 0021 13l-8.188-3.639a2 2 0 00-1.624 0L3 13.001a11.6 11.6 0 002.81 7.76"
        />
        <path d="M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      </g>
    </svg>
  )
}
