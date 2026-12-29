// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    14% { transform: translateX(-1px); }
    37% { transform: translateX(2px) translateY(-1px); }
    55% { transform: translateX(3px); }
    82% { transform: none; }
  }
  .trace-bike { stroke-dasharray: 6 23.43; animation: trace-bike var(--beat); }
  @keyframes trace-bike {
    0%, 16% {stroke-dashoffset:7;opacity:0 }
    22% {opacity:.9 }
    54% {stroke-dashoffset:-21.43;opacity:.65 }
    60%,100% {stroke-dashoffset:-23.43;opacity:0 }
  }
  .rotor1 { transform-origin: 18.5px 17.5px; animation: rotor1 var(--beat); }
  @keyframes rotor1 {
    8% { transform: none; }
    82% { transform: rotate(360deg); }
    100% { transform: rotate(360deg); }
  }
  .rotor2 { transform-origin: 5.5px 17.5px; animation: rotor2 var(--beat); }
  @keyframes rotor2 {
    8% { transform: none; }
    82% { transform: rotate(360deg); }
    100% { transform: rotate(360deg); }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <circle class="wash" cx="18.5" cy="17.5" r="3.5" />
        <circle class="trace-bike tracer" cx="18.5" cy="17.5" r="3.5" />
        <path class="rotor1" stroke-width="1.2" d="M18.5 17.5v-2.66" />
        <circle cx="5.5" cy="17.5" r="3.5" />
        <path class="rotor2" stroke-width="1.2" d="M5.5 17.5v-2.66" />
        <circle cx="15" cy="5" r="1" />
        <path d="M12 17.5V14l-3-3 4-3 2 3h2" />
      </g>
    </svg>
  )
}
