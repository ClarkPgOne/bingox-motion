// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    16% { transform: translateX(-3px) translateY(2px); }
    31% { transform: translateX(2px) translateY(-1px); }
    45% { transform: translateX(-1px) translateY(1px); }
    58% { transform: translateX(3px) translateY(-2px); }
    79% { transform: none; }
  }
  .trace-eraser { stroke-dasharray: 10 66.42; animation: trace-eraser var(--beat); }
  @keyframes trace-eraser {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-64.42;opacity:.65 }
    80%,100% {stroke-dashoffset:-66.42;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21" />
        <path
          class="trace-eraser tracer"
          d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21"
        />
        <path d="m5.082 11.09 8.828 8.828" />
      </g>
    </svg>
  )
}
