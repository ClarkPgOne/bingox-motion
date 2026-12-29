// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part2 { transform-origin: 6px 12px; animation: part2 var(--beat); }
  @keyframes part2 {
    12% { transform: none; }
    24% { transform: scale(.42); }
    38% { transform: scale(1.17); }
    55% { transform: none; }
  }
  .part3 { transform-origin: 18px 19px; animation: part3 var(--beat); }
  @keyframes part3 {
    20% { transform: none; }
    32% { transform: scale(.42); }
    46% { transform: scale(1.17); }
    63% { transform: none; }
  }
  .trace-share-2 { stroke-dasharray: 5.14 20.37; animation: trace-share-2 var(--beat); }
  @keyframes trace-share-2 {
    0%, 15% {stroke-dashoffset:6.14;opacity:0 }
    21% {opacity:.9 }
    51% {stroke-dashoffset:-18.37;opacity:.65 }
    57%,100% {stroke-dashoffset:-20.37;opacity:0 }
  }
  .part4 { transform-origin: 12.01px 15.5px; stroke-dasharray: 8.91; animation: part4 var(--beat); }
  @keyframes part4 {
    0%, 16%, 70%, 100% {stroke-dashoffset:0 }
    30% {stroke-dashoffset:7.84;opacity:.32 }
    64% {stroke-dashoffset:0;opacity:1 }
  }
  .part5 { transform-origin: 12px 8.5px; stroke-dasharray: 8.9; animation: part5 var(--beat); }
  @keyframes part5 {
    0%, 14%, 68%, 100% {stroke-dashoffset:0 }
    28% {stroke-dashoffset:7.83;opacity:.32 }
    62% {stroke-dashoffset:0;opacity:1 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <circle class="wash" cx="18" cy="5" r="3" />
      <circle class="part2" cx="6" cy="12" r="3" />
      <g class="part3">
        <circle cx="18" cy="19" r="3" />
        <circle class="trace-share-2 tracer" cx="18" cy="19" r="3" />
      </g>
      <line class="part4" x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
      <line class="part5" x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
    </svg>
  )
}
