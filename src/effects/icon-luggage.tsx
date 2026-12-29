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
  .trace-luggage { stroke-dasharray: 10 46.57; animation: trace-luggage var(--beat); }
  @keyframes trace-luggage {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    69% {stroke-dashoffset:-44.57;opacity:.65 }
    75%,100% {stroke-dashoffset:-46.57;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M6 20a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2" />
        <path
          class="trace-luggage tracer"
          d="M6 20a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2"
        />
        <path d="M8 18V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v14" />
        <path d="M10 20h4" />
        <circle cx="16" cy="20" r="2" />
        <circle cx="8" cy="20" r="2" />
      </g>
    </svg>
  )
}
