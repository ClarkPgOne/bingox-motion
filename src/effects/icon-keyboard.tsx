// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 10.01px 8px; animation: part1 var(--beat); }
  @keyframes part1 {
    15% { transform: none; }
    27% { transform: scale(.42); }
    41% { transform: scale(1.17); }
    58% { transform: none; }
  }
  .part2 { transform-origin: 12.01px 12px; animation: part2 var(--beat); }
  @keyframes part2 {
    21% { transform: none; }
    33% { transform: scale(.42); }
    47% { transform: scale(1.17); }
    64% { transform: none; }
  }
  .part3 { transform-origin: 14.01px 8px; animation: part3 var(--beat); }
  @keyframes part3 {
    15% { transform: none; }
    27% { transform: scale(.42); }
    41% { transform: scale(1.17); }
    58% { transform: none; }
  }
  .part4 { transform-origin: 16.01px 12px; animation: part4 var(--beat); }
  @keyframes part4 {
    21% { transform: none; }
    33% { transform: scale(.42); }
    47% { transform: scale(1.17); }
    64% { transform: none; }
  }
  .part5 { transform-origin: 18.01px 8px; animation: part5 var(--beat); }
  @keyframes part5 {
    15% { transform: none; }
    27% { transform: scale(.42); }
    41% { transform: scale(1.17); }
    58% { transform: none; }
  }
  .part6 { transform-origin: 6.01px 8px; animation: part6 var(--beat); }
  @keyframes part6 {
    15% { transform: none; }
    27% { transform: scale(.42); }
    41% { transform: scale(1.17); }
    58% { transform: none; }
  }
  .part7 { transform-origin: 12px 16px; stroke-dasharray: 11; animation: part7 var(--beat); }
  @keyframes part7 {
    0%, 28%, 82%, 100% {stroke-dashoffset:0 }
    42% {stroke-dashoffset:9.68;opacity:.32 }
    76% {stroke-dashoffset:0;opacity:1 }
  }
  .trace-keyboard { stroke-dasharray: 2.8 12; animation: trace-keyboard var(--beat); }
  @keyframes trace-keyboard {
    0%, 12% {stroke-dashoffset:3.8;opacity:0 }
    18% {opacity:.9 }
    41% {stroke-dashoffset:-10;opacity:.65 }
    47%,100% {stroke-dashoffset:-12;opacity:0 }
  }
  .part8 { transform-origin: 8.01px 12px; animation: part8 var(--beat); }
  @keyframes part8 {
    21% { transform: none; }
    33% { transform: scale(.42); }
    47% { transform: scale(1.17); }
    64% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="part1" d="M10 8h.01" />
      <path class="part2" d="M12 12h.01" />
      <path class="part3" d="M14 8h.01" />
      <path class="part4" d="M16 12h.01" />
      <path class="part5" d="M18 8h.01" />
      <path class="part6" d="M6 8h.01" />
      <g class="part7">
        <path d="M7 16h10" />
        <path class="trace-keyboard tracer" d="M7 16h10" />
      </g>
      <path class="part8" d="M8 12h.01" />
      <rect class="wash" width="20" height="16" x="2" y="4" rx="2" />
    </svg>
  )
}
