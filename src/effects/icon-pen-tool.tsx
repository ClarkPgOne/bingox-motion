// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 10px 10px; stroke-dasharray: 44.33; animation: part1 var(--beat); }
  @keyframes part1 {
    0%, 14%, 68%, 100% {stroke-dashoffset:0 }
    28% {stroke-dashoffset:39.01;opacity:.32 }
    62% {stroke-dashoffset:0;opacity:1 }
  }
  .part2 { transform-origin: 17px 17px; stroke-dasharray: 30.05; animation: part2 var(--beat); }
  @keyframes part2 {
    0%, 19%, 73%, 100% {stroke-dashoffset:0 }
    33% {stroke-dashoffset:26.44;opacity:.32 }
    67% {stroke-dashoffset:0;opacity:1 }
  }
  .trace-pen-tool { stroke-dasharray: 8.13 31.05; animation: trace-pen-tool var(--beat); }
  @keyframes trace-pen-tool {
    0%, 15% {stroke-dashoffset:9.13;opacity:0 }
    21% {opacity:.9 }
    60% {stroke-dashoffset:-29.05;opacity:.65 }
    66%,100% {stroke-dashoffset:-31.05;opacity:0 }
  }
  .part3 { transform-origin: 6.29px 6.29px; stroke-dasharray: 10.31; animation: part3 var(--beat); }
  @keyframes part3 {
    0%, 11%, 65%, 100% {stroke-dashoffset:0 }
    25% {stroke-dashoffset:9.08;opacity:.32 }
    59% {stroke-dashoffset:0;opacity:1 }
  }
  .part4 { transform-origin: 11px 11px; animation: part4 var(--beat); }
  @keyframes part4 {
    14% { transform: none; }
    26% { transform: scale(.42); }
    40% { transform: scale(1.17); }
    57% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path
        class="part1"
        d="m18 13-.654-4.736a4 4 0 00-2.756-3.266l-9.163-2.9a2 2 0 00-2.017.493l-.82.819a2 2 0 00-.492 2.017l2.9 9.163a4 4 0 003.266 2.756L13 18"
      />
      <g class="part2">
        <path d="M18.648 12.352a1.205 1.205 0 011.704 0l1.296 1.296a1.205 1.205 0 010 1.704l-6.296 6.296a1.205 1.205 0 01-1.704 0l-1.296-1.296a1.205 1.205 0 010-1.704z" />
        <path
          class="trace-pen-tool tracer"
          d="M18.648 12.352a1.205 1.205 0 011.704 0l1.296 1.296a1.205 1.205 0 010 1.704l-6.296 6.296a1.205 1.205 0 01-1.704 0l-1.296-1.296a1.205 1.205 0 010-1.704z"
        />
      </g>
      <path class="part3" d="m3 3 6.586 6.586" />
      <circle class="part4" cx="11" cy="11" r="2" />
    </svg>
  )
}
