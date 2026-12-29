// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 17px; animation: gesture var(--beat); }
  @keyframes gesture {
    12% { transform: scale(.77, .88); }
    34% { transform: scale(1.1, 1.03); }
    48% { transform: scale(1, 1); }
    67% { transform: none; }
  }
  .trace-mail-open { stroke-dasharray: 10 70.57; animation: trace-mail-open var(--beat); }
  @keyframes trace-mail-open {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-68.57;opacity:.65 }
    80%,100% {stroke-dashoffset:-70.57;opacity:0 }
  }
  .part2 { transform-origin: 12px 13px; animation: part2 var(--beat); }
  @keyframes part2 {
    15% { transform: none; }
    36% { transform: scale(1.08, .72); }
    44% { transform: scale(1.08, .72); }
    80% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path
          class="wash"
          d="M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z"
        />
        <path
          class="trace-mail-open tracer"
          d="M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z"
        />
        <path class="part2" d="m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10" />
      </g>
    </svg>
  )
}
