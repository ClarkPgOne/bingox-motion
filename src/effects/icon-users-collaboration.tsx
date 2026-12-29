// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 16.73px 6.1px; stroke-dasharray: 11.32; animation: part1 var(--beat); }
  @keyframes part1 {
    0%, 16%, 70%, 100% {stroke-dashoffset:0 }
    30% {stroke-dashoffset:9.96;opacity:.32 }
    64% {stroke-dashoffset:0;opacity:1 }
  }
  .part2 { transform-origin: 17px 21px; stroke-dasharray: 11.28; animation: part2 var(--beat); }
  @keyframes part2 {
    0%, 20%, 74%, 100% {stroke-dashoffset:0 }
    34% {stroke-dashoffset:9.93;opacity:.32 }
    68% {stroke-dashoffset:0;opacity:1 }
  }
  .part3 { transform-origin: 7px 11px; stroke-dasharray: 11.28; animation: part3 var(--beat); }
  @keyframes part3 {
    0%, 12%, 66%, 100% {stroke-dashoffset:0 }
    26% {stroke-dashoffset:9.93;opacity:.32 }
    60% {stroke-dashoffset:0;opacity:1 }
  }
  .part4 { transform-origin: 6.51px 18.22px; stroke-dasharray: 8.19; animation: part4 var(--beat); }
  @keyframes part4 {
    0%, 14%, 68%, 100% {stroke-dashoffset:0 }
    28% {stroke-dashoffset:7.21;opacity:.32 }
    62% {stroke-dashoffset:0;opacity:1 }
  }
  .part6 { transform-origin: 7px 4px; animation: part6 var(--beat); }
  @keyframes part6 {
    10% { transform: none; }
    22% { transform: scale(.42); }
    36% { transform: scale(1.17); }
    53% { transform: none; }
  }
  .trace-users-collaboration { stroke-dasharray: 3.17 13.31; animation: trace-users-collaboration var(--beat); }
  @keyframes trace-users-collaboration {
    0%, 9% {stroke-dashoffset:4.17;opacity:0 }
    15% {opacity:.9 }
    39% {stroke-dashoffset:-11.31;opacity:.65 }
    45%,100% {stroke-dashoffset:-13.31;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="part1" d="M12.925 3.047a9 9 0 017.616 6.11" />
      <path class="part2" d="M13 22a2 2 0 012-2h4a2 2 0 012 2" />
      <path class="part3" d="M3 12a2 2 0 012-2h4a2 2 0 012 2" />
      <path class="part4" d="M3.889 15.9a9 9 0 005.247 4.632" />
      <circle class="wash" cx="17" cy="14" r="2" />
      <g class="part6">
        <circle cx="7" cy="4" r="2" />
        <circle class="trace-users-collaboration tracer" cx="7" cy="4" r="2" />
      </g>
    </svg>
  )
}
