// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    15% { transform: none; }
    24% { transform: scale(1.065); }
    39% { transform: none; }
    49% { transform: scale(1.04); }
    62% { transform: none; }
  }
  .part1 { transform-origin: 12px 12px; animation: part1 var(--beat); }
  @keyframes part1 {
    0%,15%,77%,100% {fill:currentColor;fill-opacity:0 }
    37%,49% {fill:currentColor;fill-opacity:.35 }
  }
  .trace-smartphone-charging { stroke-dasharray: 10 65.31; animation: trace-smartphone-charging var(--beat); }
  @keyframes trace-smartphone-charging {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-63.31;opacity:.65 }
    80%,100% {stroke-dashoffset:-65.31;opacity:0 }
  }
  .part2 { transform-origin: 12px 12px; animation: part2 var(--beat); }
  @keyframes part2 {
    0%,15%,77%,100% {fill:currentColor;fill-opacity:0 }
    37%,49% {fill:currentColor;fill-opacity:.35 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <g class="part1">
          <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
          <rect
            class="trace-smartphone-charging tracer"
            width="14"
            height="20"
            x="5"
            y="2"
            rx="2"
            ry="2"
          />
        </g>
        <path class="part2" d="M12.667 8 10 12h4l-2.667 4" />
      </g>
    </svg>
  )
}
