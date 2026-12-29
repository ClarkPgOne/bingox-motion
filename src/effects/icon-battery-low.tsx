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
  .part3 { transform-origin: 10px 12px; animation: part3 var(--beat); }
  @keyframes part3 {
    0%,14%,76%,100% {fill:currentColor;fill-opacity:0 }
    36%,48% {fill:currentColor;fill-opacity:.35 }
  }
  .trace-battery-low { stroke-dasharray: 10 53.31; animation: trace-battery-low var(--beat); }
  @keyframes trace-battery-low {
    0%, 11% {stroke-dashoffset:11;opacity:0 }
    17% {opacity:.9 }
    73% {stroke-dashoffset:-51.31;opacity:.65 }
    79%,100% {stroke-dashoffset:-53.31;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M22 14v-4" />
        <path d="M6 14v-4" />
        <g class="part3">
          <rect x="2" y="6" width="16" height="12" rx="2" />
          <rect class="trace-battery-low tracer" x="2" y="6" width="16" height="12" rx="2" />
        </g>
      </g>
    </svg>
  )
}
