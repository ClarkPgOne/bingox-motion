// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .trace-credit-card-check { stroke-dasharray: 10 49.93; animation: trace-credit-card-check var(--beat); }
  @keyframes trace-credit-card-check {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    72% {stroke-dashoffset:-47.93;opacity:.65 }
    78%,100% {stroke-dashoffset:-49.93;opacity:0 }
  }
  .part4 { transform-origin: 19px 17px; stroke-dasharray: 9.49; animation: part4 var(--beat); }
  @keyframes part4 {
    0%,72%,100% {stroke-dashoffset:0;opacity:1 }
    19%,28% {stroke-dashoffset:9.49;opacity:0 }
    34% {opacity:1 }
    58% {stroke-dashoffset:0;stroke-width:2.5 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12.5 19H4a2 2 0 01-2-2V7a2 2 0 012-2h16a2 2 0 012 2v4" />
      <path
        class="trace-credit-card-check tracer"
        d="M12.5 19H4a2 2 0 01-2-2V7a2 2 0 012-2h16a2 2 0 012 2v4"
      />
      <path d="M2 10h20" />
      <path d="M6 14h2" />
      <path class="part4" d="m16 17 2 2 4-4" />
    </svg>
  )
}
