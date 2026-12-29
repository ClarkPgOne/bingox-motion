// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    14% { transform: scale(.8) rotate(-7deg); }
    28% { transform: scale(1.1) rotate(4deg); }
    54% { transform: none; }
  }
  .echo { transform-origin: 12px 12px; animation: echo var(--beat); }
  @keyframes echo {
    0%, 16% {opacity:0;transform:scale(.38) }
    31% {opacity:.74 }
    67%, 100% {opacity:0;transform:scale(1.38) }
  }
  .trace-wand-sparkles { stroke-dasharray: 10 59.33; animation: trace-wand-sparkles var(--beat); }
  @keyframes trace-wand-sparkles {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-57.33;opacity:.65 }
    80%,100% {stroke-dashoffset:-59.33;opacity:0 }
  }
  .part2 { transform-origin: 15.5px 8.5px; animation: part2 var(--beat); }
  @keyframes part2 {
    16% { transform: none; }
    37% { transform: translateX(1.14px) translateY(-1.14px); }
    47% { transform: translateX(1.14px) translateY(-1.14px); }
    82% { transform: none; }
  }
  .part3 { transform-origin: 5px 8px; animation: part3 var(--beat); }
  @keyframes part3 {
    11% { transform: none; }
    32% { transform: translateX(-2.28px) translateY(-1.3px); }
    42% { transform: translateX(-2.28px) translateY(-1.3px); }
    77% { transform: none; }
  }
  .part4 { transform-origin: 19px 16px; animation: part4 var(--beat); }
  @keyframes part4 {
    20% { transform: none; }
    41% { transform: translateX(2.28px) translateY(1.3px); }
    51% { transform: translateX(2.28px) translateY(1.3px); }
    86% { transform: none; }
  }
  .part5 { transform-origin: 10px 3px; animation: part5 var(--beat); }
  @keyframes part5 {
    12% { transform: none; }
    33% { transform: translateX(-0.65px) translateY(-2.93px); }
    43% { transform: translateX(-0.65px) translateY(-2.93px); }
    78% { transform: none; }
  }
  .part6 { transform-origin: 5px 8px; animation: part6 var(--beat); }
  @keyframes part6 {
    11% { transform: none; }
    32% { transform: translateX(-2.28px) translateY(-1.3px); }
    42% { transform: translateX(-2.28px) translateY(-1.3px); }
    77% { transform: none; }
  }
  .part7 { transform-origin: 19px 16px; animation: part7 var(--beat); }
  @keyframes part7 {
    20% { transform: none; }
    41% { transform: translateX(2.28px) translateY(1.3px); }
    51% { transform: translateX(2.28px) translateY(1.3px); }
    86% { transform: none; }
  }
  .part8 { transform-origin: 10px 3px; animation: part8 var(--beat); }
  @keyframes part8 {
    12% { transform: none; }
    33% { transform: translateX(-0.65px) translateY(-2.93px); }
    43% { transform: translateX(-0.65px) translateY(-2.93px); }
    78% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72" />
        <path
          class="trace-wand-sparkles tracer"
          d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"
        />
        <path class="part2" d="m14 7 3 3" />
        <path class="part3" d="M5 6v4" />
        <path class="part4" d="M19 14v4" />
        <path class="part5" d="M10 2v2" />
        <path class="part6" d="M7 8H3" />
        <path class="part7" d="M21 16h-4" />
        <path class="part8" d="M11 3H9" />
      </g>
      <path class="echo" d="M12 0v3m12 9h-3m-9 12v-3m-12-9h3M4 4l2 2m14-2-2 2M4 20l2-2m14 2-2-2" />
    </svg>
  )
}
