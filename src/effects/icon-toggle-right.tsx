// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .switchKnob { animation: switchKnob var(--beat); }
  @keyframes switchKnob {
    10% { transform: none; }
    39% { transform: translateX(-6px); }
    65% { transform: translateX(-6px); }
    91% { transform: none; }
  }
  .trace-toggle-right { stroke-dasharray: 10 57.7; animation: trace-toggle-right var(--beat); }
  @keyframes trace-toggle-right {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-55.7;opacity:.65 }
    80%,100% {stroke-dashoffset:-57.7;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <circle class="switchKnob" cx="15" cy="12" r="3" />
      <rect class="wash" width="20" height="14" x="2" y="5" rx="7" />
      <rect class="trace-toggle-right tracer" width="20" height="14" x="2" y="5" rx="7" />
    </svg>
  )
}
