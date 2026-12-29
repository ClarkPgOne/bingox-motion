// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    10% { transform: none; }
    31% { transform: rotate(-5deg); }
    59% { transform: rotate(3deg); }
    81% { transform: none; }
  }
  .part1 { transform-origin: 6.5px 7.5px; animation: part1 var(--beat); }
  @keyframes part1 {
    11% { transform: none; }
    32% { transform: translateY(-1.67px); }
    50% { transform: translateY(-1.67px); }
    81% { transform: none; }
  }
  .trace-layout-dashboard { stroke-dasharray: 8.3 31.66; animation: trace-layout-dashboard var(--beat); }
  @keyframes trace-layout-dashboard {
    0%, 9% {stroke-dashoffset:9.3;opacity:0 }
    15% {opacity:.9 }
    54% {stroke-dashoffset:-29.66;opacity:.65 }
    60%,100% {stroke-dashoffset:-31.66;opacity:0 }
  }
  .part2 { transform-origin: 17.5px 5.5px; animation: part2 var(--beat); }
  @keyframes part2 {
    16% { transform: none; }
    37% { transform: translateY(-2.4px); }
    55% { transform: translateY(-2.4px); }
    86% { transform: none; }
  }
  .part3 { transform-origin: 17.5px 16.5px; animation: part3 var(--beat); }
  @keyframes part3 {
    19% { transform: none; }
    40% { transform: translateY(1.67px); }
    58% { transform: translateY(1.67px); }
    89% { transform: none; }
  }
  .part4 { transform-origin: 6.5px 18.5px; animation: part4 var(--beat); }
  @keyframes part4 {
    14% { transform: none; }
    35% { transform: translateY(2.4px); }
    53% { transform: translateY(2.4px); }
    84% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <g class="part1">
          <rect class="wash" width="7" height="9" x="3" y="3" rx="1" />
          <rect class="trace-layout-dashboard tracer" width="7" height="9" x="3" y="3" rx="1" />
        </g>
        <rect class="part2" width="7" height="5" x="14" y="3" rx="1" />
        <rect class="part3" width="7" height="9" x="14" y="12" rx="1" />
        <rect class="part4" width="7" height="5" x="3" y="16" rx="1" />
      </g>
    </svg>
  )
}
