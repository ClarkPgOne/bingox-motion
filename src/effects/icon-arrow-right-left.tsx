// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 18px 7px; animation: part1 var(--beat); }
  @keyframes part1 {
    17% { transform: none; }
    38% { transform: translateX(3px); }
    56% { transform: translateX(3px); }
    87% { transform: none; }
  }
  .part2 { transform-origin: 12px 7px; animation: part2 var(--beat); }
  @keyframes part2 {
    14% { transform: none; }
    35% { transform: translateX(3px); }
    53% { transform: translateX(3px); }
    84% { transform: none; }
  }
  .trace-arrow-right-left { stroke-dasharray: 4.48 18; animation: trace-arrow-right-left var(--beat); }
  @keyframes trace-arrow-right-left {
    0%, 12% {stroke-dashoffset:5.48;opacity:0 }
    18% {opacity:.9 }
    46% {stroke-dashoffset:-16;opacity:.65 }
    52%,100% {stroke-dashoffset:-18;opacity:0 }
  }
  .part3 { transform-origin: 6px 17px; animation: part3 var(--beat); }
  @keyframes part3 {
    13% { transform: none; }
    34% { transform: translateX(-3px); }
    52% { transform: translateX(-3px); }
    83% { transform: none; }
  }
  .part4 { transform-origin: 12px 17px; animation: part4 var(--beat); }
  @keyframes part4 {
    16% { transform: none; }
    37% { transform: translateX(-3px); }
    55% { transform: translateX(-3px); }
    86% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="part1" d="m16 3 4 4-4 4" />
      <g class="part2">
        <path d="M20 7H4" />
        <path class="trace-arrow-right-left tracer" d="M20 7H4" />
      </g>
      <path class="part3" d="m8 21-4-4 4-4" />
      <path class="part4" d="M4 17h16" />
    </svg>
  )
}
