// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    14% { transform: scale(.94); }
    29% { transform: scale(1.1); }
    47% { transform: none; }
  }
  .part1 { transform-origin: 10px 4px; animation: part1 var(--beat); }
  @keyframes part1 {
    12% { transform: none; }
    33% { transform: scale(1.22); }
    41% { transform: scale(1.22); }
    77% { transform: none; }
  }
  .part2 { transform-origin: 15px 12px; animation: part2 var(--beat); }
  @keyframes part2 {
    17% { transform: none; }
    38% { transform: scale(1.22); }
    46% { transform: scale(1.22); }
    82% { transform: none; }
  }
  .part3 { transform-origin: 3px 12px; animation: part3 var(--beat); }
  @keyframes part3 {
    11% { transform: none; }
    32% { transform: scale(1.22); }
    40% { transform: scale(1.22); }
    76% { transform: none; }
  }
  .part4 { transform-origin: 21px 12px; animation: part4 var(--beat); }
  @keyframes part4 {
    19% { transform: none; }
    40% { transform: scale(1.22); }
    48% { transform: scale(1.22); }
    84% { transform: none; }
  }
  .part5 { transform-origin: 12px 13.5px; animation: part5 var(--beat); }
  @keyframes part5 {
    0%,15%,77%,100% {fill:currentColor;fill-opacity:0 }
    37%,49% {fill:currentColor;fill-opacity:.35 }
  }
  .trace-bot-message-square { stroke-dasharray: 10 59.24; animation: trace-bot-message-square var(--beat); }
  @keyframes trace-bot-message-square {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-57.24;opacity:.65 }
    80%,100% {stroke-dashoffset:-59.24;opacity:0 }
  }
  .part6 { transform-origin: 9px 12px; animation: part6 var(--beat); }
  @keyframes part6 {
    14% { transform: none; }
    35% { transform: scale(1.22); }
    43% { transform: scale(1.22); }
    79% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path class="part1" d="M12 6V2H8" />
        <path class="part2" d="M15 11v2" />
        <path class="part3" d="M2 12h2" />
        <path class="part4" d="M20 12h2" />
        <g class="part5">
          <path d="M20 16a2 2 0 0 1-2 2H8.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 4 20.286V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z" />
          <path
            class="trace-bot-message-square tracer"
            d="M20 16a2 2 0 0 1-2 2H8.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 4 20.286V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"
          />
        </g>
        <path class="part6" d="M9 11v2" />
      </g>
    </svg>
  )
}
