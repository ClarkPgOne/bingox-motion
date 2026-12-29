// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 5.5px 5.5px; animation: part1 var(--beat); }
  @keyframes part1 {
    0%, 12%, 90%, 100% {clip-path:inset(0) }
    32% {clip-path:inset(70% 0 0) }
    65% {clip-path:inset(0) }
  }
  .trace-qr-code { stroke-dasharray: 4.94 19.66; animation: trace-qr-code var(--beat); }
  @keyframes trace-qr-code {
    0%, 9% {stroke-dashoffset:5.94;opacity:0 }
    15% {opacity:.9 }
    44% {stroke-dashoffset:-17.66;opacity:.65 }
    50%,100% {stroke-dashoffset:-19.66;opacity:0 }
  }
  .part2 { transform-origin: 18.5px 5.5px; animation: part2 var(--beat); }
  @keyframes part2 {
    0%,16%,78%,100% {fill:currentColor;fill-opacity:0 }
    38%,50% {fill:currentColor;fill-opacity:.35 }
  }
  .part3 { transform-origin: 5.5px 18.5px; animation: part3 var(--beat); }
  @keyframes part3 {
    0%,14%,76%,100% {fill:currentColor;fill-opacity:0 }
    36%,48% {fill:currentColor;fill-opacity:.35 }
  }
  .part4 { transform-origin: 18.5px 18.5px; animation: part4 var(--beat); }
  @keyframes part4 {
    0%,20%,82%,100% {fill:currentColor;fill-opacity:0 }
    42%,54% {fill:currentColor;fill-opacity:.35 }
  }
  .part5 { transform-origin: 21px 21.01px; animation: part5 var(--beat); }
  @keyframes part5 {
    0%,22%,84%,100% {fill:currentColor;fill-opacity:0 }
    44%,56% {fill:currentColor;fill-opacity:.35 }
  }
  .part6 { transform-origin: 9.5px 9.5px; animation: part6 var(--beat); }
  @keyframes part6 {
    0%,13%,75%,100% {fill:currentColor;fill-opacity:0 }
    35%,47% {fill:currentColor;fill-opacity:.35 }
  }
  .part7 { transform-origin: 3px 12px; animation: part7 var(--beat); }
  @keyframes part7 {
    0%,11%,73%,100% {fill:currentColor;fill-opacity:0 }
    33%,45% {fill:currentColor;fill-opacity:.35 }
  }
  .part8 { transform-origin: 12.01px 3px; animation: part8 var(--beat); }
  @keyframes part8 {
    0%,13%,75%,100% {fill:currentColor;fill-opacity:0 }
    35%,47% {fill:currentColor;fill-opacity:.35 }
  }
  .part9 { transform-origin: 12px 16.01px; animation: part9 var(--beat); }
  @keyframes part9 {
    0%,16%,78%,100% {fill:currentColor;fill-opacity:0 }
    38%,50% {fill:currentColor;fill-opacity:.35 }
  }
  .part11 { transform-origin: 21px 12.01px; animation: part11 var(--beat); }
  @keyframes part11 {
    0%,19%,81%,100% {fill:currentColor;fill-opacity:0 }
    41%,53% {fill:currentColor;fill-opacity:.35 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="part1">
        <rect class="wash" width="5" height="5" x="3" y="3" rx="1" />
        <rect class="trace-qr-code tracer" width="5" height="5" x="3" y="3" rx="1" />
      </g>
      <rect class="part2" width="5" height="5" x="16" y="3" rx="1" />
      <rect class="part3" width="5" height="5" x="3" y="16" rx="1" />
      <path class="part4" d="M21 16h-3a2 2 0 0 0-2 2v3" />
      <path class="part5" d="M21 21v.01" />
      <path class="part6" d="M12 7v3a2 2 0 0 1-2 2H7" />
      <path class="part7" d="M3 12h.01" />
      <path class="part8" d="M12 3h.01" />
      <path class="part9" d="M12 16v.01" />
      <path d="M16 12h1" />
      <path class="part11" d="M21 12v.01" />
      <path d="M12 21v-1" />
    </svg>
  )
}
