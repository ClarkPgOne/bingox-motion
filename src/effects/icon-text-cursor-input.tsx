// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 9px 19px; animation: part1 var(--beat); }
  @keyframes part1 {
    0%,13%,37%,54%,77%,100% {opacity:1 }
    19%,30%,59%,70% {opacity:.05 }
  }
  .trace-text-cursor-input { stroke-dasharray: 6.8 26.28; animation: trace-text-cursor-input var(--beat); }
  @keyframes trace-text-cursor-input {
    0%, 15% {stroke-dashoffset:7.8;opacity:0 }
    21% {opacity:.9 }
    56% {stroke-dashoffset:-24.28;opacity:.65 }
    62%,100% {stroke-dashoffset:-26.28;opacity:0 }
  }
  .part4 { transform-origin: 9px 5px; animation: part4 var(--beat); }
  @keyframes part4 {
    0%,13%,37%,54%,77%,100% {opacity:1 }
    19%,30%,59%,70% {opacity:.05 }
  }
  .part5 { transform-origin: 9px 12px; animation: part5 var(--beat); }
  @keyframes part5 {
    0%,13%,37%,54%,77%,100% {opacity:1 }
    19%,30%,59%,70% {opacity:.05 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="part1" d="M12 20h-1a2 2 0 0 1-2-2 2 2 0 0 1-2 2H6" />
      <path d="M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7" />
      <path class="trace-text-cursor-input tracer" d="M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7" />
      <path d="M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1" />
      <path class="part4" d="M6 4h1a2 2 0 0 1 2 2 2 2 0 0 1 2-2h1" />
      <path class="part5" d="M9 6v12" />
    </svg>
  )
}
