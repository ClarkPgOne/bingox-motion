// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    12% { transform: none; }
    38% { transform: scale(1.08); }
    62% { transform: scale(1.08); }
    80% { transform: none; }
  }
  .part1 { transform-origin: 18px 18px; animation: part1 var(--beat); }
  @keyframes part1 {
    20% { transform: none; }
    41% { transform: translateX(1.95px) translateY(1.95px); }
    51% { transform: translateX(1.95px) translateY(1.95px); }
    86% { transform: none; }
  }
  .part2 { transform-origin: 18px 6px; animation: part2 var(--beat); }
  @keyframes part2 {
    16% { transform: none; }
    37% { transform: translateX(1.95px) translateY(-1.95px); }
    47% { transform: translateX(1.95px) translateY(-1.95px); }
    82% { transform: none; }
  }
  .part3 { transform-origin: 18.5px 18.5px; animation: part3 var(--beat); }
  @keyframes part3 {
    20% { transform: none; }
    41% { transform: translateX(2.11px) translateY(2.11px); }
    51% { transform: translateX(2.11px) translateY(2.11px); }
    86% { transform: none; }
  }
  .trace-expand { stroke-dasharray: 2.8 12; animation: trace-expand var(--beat); }
  @keyframes trace-expand {
    0%, 16% {stroke-dashoffset:3.8;opacity:0 }
    22% {opacity:.9 }
    45% {stroke-dashoffset:-10;opacity:.65 }
    51%,100% {stroke-dashoffset:-12;opacity:0 }
  }
  .part4 { transform-origin: 18.5px 5.5px; animation: part4 var(--beat); }
  @keyframes part4 {
    16% { transform: none; }
    37% { transform: translateX(2.11px) translateY(-2.11px); }
    47% { transform: translateX(2.11px) translateY(-2.11px); }
    82% { transform: none; }
  }
  .part5 { transform-origin: 5.5px 18.5px; animation: part5 var(--beat); }
  @keyframes part5 {
    14% { transform: none; }
    35% { transform: translateX(-2.11px) translateY(2.11px); }
    45% { transform: translateX(-2.11px) translateY(2.11px); }
    80% { transform: none; }
  }
  .part6 { transform-origin: 6px 18px; animation: part6 var(--beat); }
  @keyframes part6 {
    14% { transform: none; }
    35% { transform: translateX(-1.95px) translateY(1.95px); }
    45% { transform: translateX(-1.95px) translateY(1.95px); }
    80% { transform: none; }
  }
  .part7 { transform-origin: 5.5px 5.5px; animation: part7 var(--beat); }
  @keyframes part7 {
    10% { transform: none; }
    31% { transform: translateX(-2.11px) translateY(-2.11px); }
    41% { transform: translateX(-2.11px) translateY(-2.11px); }
    76% { transform: none; }
  }
  .part8 { transform-origin: 6px 6px; animation: part8 var(--beat); }
  @keyframes part8 {
    11% { transform: none; }
    32% { transform: translateX(-1.95px) translateY(-1.95px); }
    42% { transform: translateX(-1.95px) translateY(-1.95px); }
    77% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path class="part1" d="m15 15 6 6" />
        <path class="part2" d="m15 9 6-6" />
        <g class="part3">
          <path d="M21 16v5h-5" />
          <path class="trace-expand tracer" d="M21 16v5h-5" />
        </g>
        <path class="part4" d="M21 8V3h-5" />
        <path class="part5" d="M3 16v5h5" />
        <path class="part6" d="m3 21 6-6" />
        <path class="part7" d="M3 8V3h5" />
        <path class="part8" d="M9 9 3 3" />
      </g>
    </svg>
  )
}
