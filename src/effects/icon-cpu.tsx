// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 12px 21px; stroke-dasharray: 3; animation: part1 var(--beat); }
  @keyframes part1 {
    0%, 17%, 71%, 100% {stroke-dashoffset:0 }
    31% {stroke-dashoffset:2.64;opacity:.32 }
    65% {stroke-dashoffset:0;opacity:1 }
  }
  .part2 { transform-origin: 12px 3px; stroke-dasharray: 3; animation: part2 var(--beat); }
  @keyframes part2 {
    0%, 13%, 67%, 100% {stroke-dashoffset:0 }
    27% {stroke-dashoffset:2.64;opacity:.32 }
    61% {stroke-dashoffset:0;opacity:1 }
  }
  .part3 { transform-origin: 17px 21px; stroke-dasharray: 3; animation: part3 var(--beat); }
  @keyframes part3 {
    0%, 20%, 74%, 100% {stroke-dashoffset:0 }
    34% {stroke-dashoffset:2.64;opacity:.32 }
    68% {stroke-dashoffset:0;opacity:1 }
  }
  .part4 { transform-origin: 17px 3px; stroke-dasharray: 3; animation: part4 var(--beat); }
  @keyframes part4 {
    0%, 15%, 69%, 100% {stroke-dashoffset:0 }
    29% {stroke-dashoffset:2.64;opacity:.32 }
    63% {stroke-dashoffset:0;opacity:1 }
  }
  .part5 { transform-origin: 3px 12px; stroke-dasharray: 3; animation: part5 var(--beat); }
  @keyframes part5 {
    0%, 11%, 65%, 100% {stroke-dashoffset:0 }
    25% {stroke-dashoffset:2.64;opacity:.32 }
    59% {stroke-dashoffset:0;opacity:1 }
  }
  .part6 { transform-origin: 3px 17px; stroke-dasharray: 3; animation: part6 var(--beat); }
  @keyframes part6 {
    0%, 12%, 66%, 100% {stroke-dashoffset:0 }
    26% {stroke-dashoffset:2.64;opacity:.32 }
    60% {stroke-dashoffset:0;opacity:1 }
  }
  .part7 { transform-origin: 3px 7px; stroke-dasharray: 3; animation: part7 var(--beat); }
  @keyframes part7 {
    0%, 9%, 63%, 100% {stroke-dashoffset:0 }
    23% {stroke-dashoffset:2.64;opacity:.32 }
    57% {stroke-dashoffset:0;opacity:1 }
  }
  .part8 { transform-origin: 21px 12px; stroke-dasharray: 3; animation: part8 var(--beat); }
  @keyframes part8 {
    0%, 19%, 73%, 100% {stroke-dashoffset:0 }
    33% {stroke-dashoffset:2.64;opacity:.32 }
    67% {stroke-dashoffset:0;opacity:1 }
  }
  .part9 { transform-origin: 21px 17px; stroke-dasharray: 3; animation: part9 var(--beat); }
  @keyframes part9 {
    0%, 21%, 75%, 100% {stroke-dashoffset:0 }
    35% {stroke-dashoffset:2.64;opacity:.32 }
    69% {stroke-dashoffset:0;opacity:1 }
  }
  .part10 { transform-origin: 21px 7px; stroke-dasharray: 3; animation: part10 var(--beat); }
  @keyframes part10 {
    0%, 18%, 72%, 100% {stroke-dashoffset:0 }
    32% {stroke-dashoffset:2.64;opacity:.32 }
    66% {stroke-dashoffset:0;opacity:1 }
  }
  .part11 { transform-origin: 7px 21px; stroke-dasharray: 3; animation: part11 var(--beat); }
  @keyframes part11 {
    0%, 15%, 69%, 100% {stroke-dashoffset:0 }
    29% {stroke-dashoffset:2.64;opacity:.32 }
    63% {stroke-dashoffset:0;opacity:1 }
  }
  .part12 { transform-origin: 7px 3px; stroke-dasharray: 3; animation: part12 var(--beat); }
  @keyframes part12 {
    0%, 10%, 64%, 100% {stroke-dashoffset:0 }
    24% {stroke-dashoffset:2.64;opacity:.32 }
    58% {stroke-dashoffset:0;opacity:1 }
  }
  .part14 { transform-origin: 12px 12px; stroke-dasharray: 30.66; animation: part14 var(--beat); }
  @keyframes part14 {
    0%, 15%, 69%, 100% {stroke-dashoffset:0 }
    29% {stroke-dashoffset:26.98;opacity:.32 }
    63% {stroke-dashoffset:0;opacity:1 }
  }
  .trace-cpu { stroke-dasharray: 8.3 31.66; animation: trace-cpu var(--beat); }
  @keyframes trace-cpu {
    0%, 12% {stroke-dashoffset:9.3;opacity:0 }
    18% {opacity:.9 }
    57% {stroke-dashoffset:-29.66;opacity:.65 }
    63%,100% {stroke-dashoffset:-31.66;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="part1" d="M12 20v2" />
      <path class="part2" d="M12 2v2" />
      <path class="part3" d="M17 20v2" />
      <path class="part4" d="M17 2v2" />
      <path class="part5" d="M2 12h2" />
      <path class="part6" d="M2 17h2" />
      <path class="part7" d="M2 7h2" />
      <path class="part8" d="M20 12h2" />
      <path class="part9" d="M20 17h2" />
      <path class="part10" d="M20 7h2" />
      <path class="part11" d="M7 20v2" />
      <path class="part12" d="M7 2v2" />
      <rect class="wash" x="4" y="4" width="16" height="16" rx="2" />
      <g class="part14">
        <rect x="8" y="8" width="8" height="8" rx="1" />
        <rect class="trace-cpu tracer" x="8" y="8" width="8" height="8" rx="1" />
      </g>
    </svg>
  )
}
