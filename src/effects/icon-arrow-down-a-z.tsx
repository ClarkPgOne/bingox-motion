// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .advance { animation: advance var(--beat); }
  @keyframes advance {
    15% { transform: translateX(0px) translateY(-1px); }
    36% { transform: translateX(0.0px) translateY(2.8px); }
    46% { transform: translateX(0.0px) translateY(1.736px); }
    60% { transform: translateX(0.0px) translateY(2.2399999999999998px); }
    84% { transform: none; }
  }
  .trace-arrow-down-a-z { stroke-dasharray: 4.99 19.81; animation: trace-arrow-down-a-z var(--beat); }
  @keyframes trace-arrow-down-a-z {
    0%, 15% {stroke-dashoffset:5.99;opacity:0 }
    21% {opacity:.9 }
    50% {stroke-dashoffset:-17.81;opacity:.65 }
    56%,100% {stroke-dashoffset:-19.81;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="advance" d="m3 16 4 4 4-4" />
      <path class="advance" d="M7 20V4" />
      <path d="M20 8h-5" />
      <path d="M15 10V6.5a2.5 2.5 0 0 1 5 0V10" />
      <path d="M15 14h5l-5 6h5" />
      <path class="trace-arrow-down-a-z tracer" d="M15 14h5l-5 6h5" />
    </svg>
  )
}
