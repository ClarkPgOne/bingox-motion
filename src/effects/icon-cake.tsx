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
  .part1 { transform-origin: 12px 16px; animation: part1 var(--beat); }
  @keyframes part1 {
    0%,16%,78%,100% {fill:currentColor;fill-opacity:0 }
    38%,50% {fill:currentColor;fill-opacity:.35 }
  }
  .trace-cake { stroke-dasharray: 9.6 36.28; animation: trace-cake var(--beat); }
  @keyframes trace-cake {
    0%, 12% {stroke-dashoffset:10.6;opacity:0 }
    18% {opacity:.9 }
    61% {stroke-dashoffset:-34.28;opacity:.65 }
    67%,100% {stroke-dashoffset:-36.28;opacity:0 }
  }
  .part2 { transform-origin: 12px 16px; animation: part2 var(--beat); }
  @keyframes part2 {
    0%,16%,78%,100% {fill:currentColor;fill-opacity:0 }
    38%,50% {fill:currentColor;fill-opacity:.35 }
  }
  .part7 { transform-origin: 7.01px 4px; animation: part7 var(--beat); }
  @keyframes part7 {
    0%,10%,72%,100% {fill:currentColor;fill-opacity:0 }
    32%,44% {fill:currentColor;fill-opacity:.35 }
  }
  .part8 { transform-origin: 12.01px 4px; animation: part8 var(--beat); }
  @keyframes part8 {
    0%,13%,75%,100% {fill:currentColor;fill-opacity:0 }
    35%,47% {fill:currentColor;fill-opacity:.35 }
  }
  .part9 { transform-origin: 17.01px 4px; animation: part9 var(--beat); }
  @keyframes part9 {
    0%,15%,77%,100% {fill:currentColor;fill-opacity:0 }
    37%,49% {fill:currentColor;fill-opacity:.35 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <g class="part1">
          <path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8" />
          <path class="trace-cake tracer" d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8" />
        </g>
        <path class="part2" d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1" />
        <path d="M2 21h20" />
        <path d="M7 8v3" />
        <path d="M12 8v3" />
        <path d="M17 8v3" />
        <path class="part7" d="M7 4h.01" />
        <path class="part8" d="M12 4h.01" />
        <path class="part9" d="M17 4h.01" />
      </g>
    </svg>
  )
}
