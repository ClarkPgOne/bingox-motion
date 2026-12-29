// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 18.5px 5.5px; stroke-dasharray: 11; animation: part1 var(--beat); }
  @keyframes part1 {
    0%, 16%, 70%, 100% {stroke-dashoffset:0 }
    30% {stroke-dashoffset:9.68;opacity:.32 }
    64% {stroke-dashoffset:0;opacity:1 }
  }
  .trace-split { stroke-dasharray: 2.8 12; animation: trace-split var(--beat); }
  @keyframes trace-split {
    0%, 16% {stroke-dashoffset:3.8;opacity:0 }
    22% {opacity:.9 }
    45% {stroke-dashoffset:-10;opacity:.65 }
    51%,100% {stroke-dashoffset:-12;opacity:0 }
  }
  .part2 { transform-origin: 5.5px 5.5px; stroke-dasharray: 11; animation: part2 var(--beat); }
  @keyframes part2 {
    0%, 10%, 64%, 100% {stroke-dashoffset:0 }
    24% {stroke-dashoffset:9.68;opacity:.32 }
    58% {stroke-dashoffset:0;opacity:1 }
  }
  .part4 { transform-origin: 18px 6px; stroke-dasharray: 9.49; animation: part4 var(--beat); }
  @keyframes part4 {
    0%, 16%, 70%, 100% {stroke-dashoffset:0 }
    30% {stroke-dashoffset:8.35;opacity:.32 }
    64% {stroke-dashoffset:0;opacity:1 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="part1">
        <path d="M16 3h5v5" />
        <path class="trace-split tracer" d="M16 3h5v5" />
      </g>
      <path class="part2" d="M8 3H3v5" />
      <path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3" />
      <path class="part4" d="m15 9 6-6" />
    </svg>
  )
}
