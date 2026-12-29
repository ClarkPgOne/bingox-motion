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
  .part2 { transform-origin: 12px 7px; animation: part2 var(--beat); }
  @keyframes part2 {
    0%,14%,76%,100% {fill:currentColor;fill-opacity:0 }
    36%,48% {fill:currentColor;fill-opacity:.35 }
  }
  .trace-lamp { stroke-dasharray: 10 46.64; animation: trace-lamp var(--beat); }
  @keyframes trace-lamp {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    69% {stroke-dashoffset:-44.64;opacity:.65 }
    75%,100% {stroke-dashoffset:-46.64;opacity:0 }
  }
  .part3 { transform-origin: 12px 20px; animation: part3 var(--beat); }
  @keyframes part3 {
    0%,17%,79%,100% {fill:currentColor;fill-opacity:0 }
    39%,51% {fill:currentColor;fill-opacity:.35 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M12 12v6" />
        <g class="part2">
          <path d="M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z" />
          <path
            class="trace-lamp tracer"
            d="M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"
          />
        </g>
        <path class="part3" d="M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z" />
      </g>
    </svg>
  )
}
