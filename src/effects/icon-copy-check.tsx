// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 15px 15px; stroke-dasharray: 9.49; animation: part1 var(--beat); }
  @keyframes part1 {
    0%,72%,100% {stroke-dashoffset:0;opacity:1 }
    19%,28% {stroke-dashoffset:9.49;opacity:0 }
    34% {opacity:1 }
    58% {stroke-dashoffset:0;stroke-width:2.5 }
  }
  .trace-copy-check { stroke-dasharray: 10 53.31; animation: trace-copy-check var(--beat); }
  @keyframes trace-copy-check {
    0%, 14% {stroke-dashoffset:11;opacity:0 }
    20% {opacity:.9 }
    76% {stroke-dashoffset:-51.31;opacity:.65 }
    82%,100% {stroke-dashoffset:-53.31;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="part1" d="m12 15 2 2 4-4" />
      <rect class="wash" width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <rect class="trace-copy-check tracer" width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  )
}
