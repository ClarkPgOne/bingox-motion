// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    9% { transform: none; }
    20% { transform: scale(.91); }
    33% { transform: scale(1.09); }
    51% { transform: none; }
  }
  .echo { transform-origin: 12px 12px; animation: echo var(--beat); }
  @keyframes echo {
    0%, 16% {opacity:0;transform:scale(.38) }
    31% {opacity:.74 }
    67%, 100% {opacity:0;transform:scale(1.38) }
  }
  .part1 { transform-origin: 12px 12px; animation: part1 var(--beat); }
  @keyframes part1 {
    0%,15%,77%,100% {fill:currentColor;fill-opacity:0 }
    37%,49% {fill:currentColor;fill-opacity:.35 }
  }
  .trace-cast { stroke-dasharray: 10 47.43; animation: trace-cast var(--beat); }
  @keyframes trace-cast {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    70% {stroke-dashoffset:-45.43;opacity:.65 }
    76%,100% {stroke-dashoffset:-47.43;opacity:0 }
  }
  .part2 { transform-origin: 6px 16px; animation: part2 var(--beat); }
  @keyframes part2 {
    0%,13%,75%,100% {fill:currentColor;fill-opacity:0 }
    35%,47% {fill:currentColor;fill-opacity:.35 }
  }
  .part3 { transform-origin: 4px 18px; animation: part3 var(--beat); }
  @keyframes part3 {
    0%,13%,75%,100% {fill:currentColor;fill-opacity:0 }
    35%,47% {fill:currentColor;fill-opacity:.35 }
  }
  .part4 { transform-origin: 2px 20px; animation: part4 var(--beat); }
  @keyframes part4 {
    0%,12%,74%,100% {fill:currentColor;fill-opacity:0 }
    34%,46% {fill:currentColor;fill-opacity:.35 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <g class="part1">
          <path d="M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6" />
          <path
            class="trace-cast tracer"
            d="M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6"
          />
        </g>
        <path class="part2" d="M2 12a9 9 0 0 1 8 8" />
        <path class="part3" d="M2 16a5 5 0 0 1 4 4" />
        <line class="part4" x1="2" x2="2.01" y1="20" y2="20" />
      </g>
      <circle class="echo" cx="12" cy="12" r="10.5" stroke-width="1.1" />
    </svg>
  )
}
