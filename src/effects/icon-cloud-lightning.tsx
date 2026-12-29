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
  .part1 { transform-origin: 12.01px 9.99px; animation: part1 var(--beat); }
  @keyframes part1 {
    0%,15%,77%,100% {fill:currentColor;fill-opacity:0 }
    37%,49% {fill:currentColor;fill-opacity:.35 }
  }
  .trace-cloud-lightning { stroke-dasharray: 10 45.3; animation: trace-cloud-lightning var(--beat); }
  @keyframes trace-cloud-lightning {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    68% {stroke-dashoffset:-43.3;opacity:.65 }
    74%,100% {stroke-dashoffset:-45.3;opacity:0 }
  }
  .part2 { transform-origin: 12px 17px; animation: part2 var(--beat); }
  @keyframes part2 {
    0%,16%,78%,100% {fill:currentColor;fill-opacity:0 }
    38%,50% {fill:currentColor;fill-opacity:.35 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <g class="part1">
          <path d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973" />
          <path
            class="trace-cloud-lightning tracer"
            d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"
          />
        </g>
        <path class="part2" d="m13 12-3 5h4l-3 5" />
      </g>
    </svg>
  )
}
