// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 10px 3px; animation: part1 var(--beat); }
  @keyframes part1 {
    0%, 13%, 74%, 100% {opacity:.2;transform:none }
    14% {transform:translateY(3px);opacity:0 }
    33% {opacity:1;transform:translate(-1.5px,0) }
    57% {transform:translateY(-3px);opacity:0 }
  }
  .part2 { transform-origin: 14px 3px; animation: part2 var(--beat); }
  @keyframes part2 {
    0%, 25%, 86%, 100% {opacity:.2;transform:none }
    26% {transform:translateY(3px);opacity:0 }
    45% {opacity:1;transform:translate(1.5px,0) }
    69% {transform:translateY(-3px);opacity:0 }
  }
  .trace-coffee { stroke-dasharray: 10 67.28; animation: trace-coffee var(--beat); }
  @keyframes trace-coffee {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-65.28;opacity:.65 }
    80%,100% {stroke-dashoffset:-67.28;opacity:0 }
  }
  .part4 { transform-origin: 6px 3px; animation: part4 var(--beat); }
  @keyframes part4 {
    0%, 25%, 86%, 100% {opacity:.2;transform:none }
    26% {transform:translateY(3px);opacity:0 }
    45% {opacity:1;transform:translate(1.5px,0) }
    69% {transform:translateY(-3px);opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="part1" d="M10 2v2" />
      <path class="part2" d="M14 2v2" />
      <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" />
      <path
        class="trace-coffee tracer"
        d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"
      />
      <path class="part4" d="M6 2v2" />
    </svg>
  )
}
