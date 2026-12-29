// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 6px 20px; stroke-dasharray: 5.64; animation: part1 var(--beat); }
  @keyframes part1 {
    0%, 14%, 68%, 100% {stroke-dashoffset:0 }
    28% {stroke-dashoffset:4.96;opacity:.32 }
    62% {stroke-dashoffset:0;opacity:1 }
  }
  .part2 { transform-origin: 8.49px 17.39px; stroke-dasharray: 4.13; animation: part2 var(--beat); }
  @keyframes part2 {
    0%, 15%, 69%, 100% {stroke-dashoffset:0 }
    29% {stroke-dashoffset:3.64;opacity:.32 }
    63% {stroke-dashoffset:0;opacity:1 }
  }
  .part3 { transform-origin: 12px 8px; stroke-dasharray: 35.69; animation: part3 var(--beat); }
  @keyframes part3 {
    0%, 14%, 68%, 100% {stroke-dashoffset:0 }
    28% {stroke-dashoffset:31.41;opacity:.32 }
    62% {stroke-dashoffset:0;opacity:1 }
  }
  .part4 { transform-origin: 5px 16px; stroke-dasharray: 13.57; animation: part4 var(--beat); }
  @keyframes part4 {
    0%, 13%, 67%, 100% {stroke-dashoffset:0 }
    27% {stroke-dashoffset:11.94;opacity:.32 }
    61% {stroke-dashoffset:0;opacity:1 }
  }
  .part5 { transform-origin: 18px 16.67px; stroke-dasharray: 32.02; animation: part5 var(--beat); }
  @keyframes part5 {
    0%, 19%, 73%, 100% {stroke-dashoffset:0 }
    33% {stroke-dashoffset:28.18;opacity:.32 }
    67% {stroke-dashoffset:0;opacity:1 }
  }
  .trace-lasso-select { stroke-dasharray: 8.69 33.02; animation: trace-lasso-select var(--beat); }
  @keyframes trace-lasso-select {
    0%, 15% {stroke-dashoffset:9.69;opacity:0 }
    21% {opacity:.9 }
    61% {stroke-dashoffset:-31.02;opacity:.65 }
    67%,100% {stroke-dashoffset:-33.02;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="part1" d="M7 22a5 5 0 0 1-2-4" />
      <path class="part2" d="M7 16.93c.96.43 1.96.74 2.99.91" />
      <path
        class="part3"
        d="M3.34 14A6.8 6.8 0 0 1 2 10c0-4.42 4.48-8 10-8s10 3.58 10 8a7.19 7.19 0 0 1-.33 2"
      />
      <path class="part4" d="M5 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
      <g class="part5">
        <path d="M14.33 22h-.09a.35.35 0 0 1-.24-.32v-10a.34.34 0 0 1 .33-.34c.08 0 .15.03.21.08l7.34 6a.33.33 0 0 1-.21.59h-4.49l-2.57 3.85a.35.35 0 0 1-.28.14z" />
        <path
          class="trace-lasso-select tracer"
          d="M14.33 22h-.09a.35.35 0 0 1-.24-.32v-10a.34.34 0 0 1 .33-.34c.08 0 .15.03.21.08l7.34 6a.33.33 0 0 1-.21.59h-4.49l-2.57 3.85a.35.35 0 0 1-.28.14z"
        />
      </g>
    </svg>
  )
}
