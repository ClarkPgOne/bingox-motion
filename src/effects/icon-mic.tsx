// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    10% { transform: none; }
    20% { transform: scale(1.15); }
    30% { transform: scale(.95); }
    40% { transform: scale(1.09); }
    57% { transform: none; }
  }
  .part2 { transform-origin: 12px 14.5px; animation: part2 var(--beat); }
  @keyframes part2 {
    0%,16%,78%,100% {fill:currentColor;fill-opacity:0 }
    38%,50% {fill:currentColor;fill-opacity:.35 }
  }
  .part3 { transform-origin: 12px 8.5px; animation: part3 var(--beat); }
  @keyframes part3 {
    0%,14%,76%,100% {fill:currentColor;fill-opacity:0 }
    36%,48% {fill:currentColor;fill-opacity:.35 }
  }
  .trace-mic { stroke-dasharray: 9.06 34.37; animation: trace-mic var(--beat); }
  @keyframes trace-mic {
    0%, 12% {stroke-dashoffset:10.06;opacity:0 }
    18% {opacity:.9 }
    59% {stroke-dashoffset:-32.37;opacity:.65 }
    65%,100% {stroke-dashoffset:-34.37;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M12 19v3" />
        <path class="part2" d="M19 10v2a7 7 0 0 1-14 0v-2" />
        <g class="part3">
          <rect x="9" y="2" width="6" height="13" rx="3" />
          <rect class="trace-mic tracer" x="9" y="2" width="6" height="13" rx="3" />
        </g>
      </g>
    </svg>
  )
}
