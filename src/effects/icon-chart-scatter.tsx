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
  .part1 { transform-origin: 7.5px 7.5px; animation: part1 var(--beat); }
  @keyframes part1 {
    12% { transform: none; }
    33% { transform: translateX(-1.47px) translateY(-1.47px); }
    43% { transform: translateX(-1.47px) translateY(-1.47px); }
    78% { transform: none; }
  }
  .part2 { transform-origin: 18.5px 5.5px; animation: part2 var(--beat); }
  @keyframes part2 {
    16% { transform: none; }
    37% { transform: translateX(2.11px) translateY(-2.11px); }
    47% { transform: translateX(2.11px) translateY(-2.11px); }
    82% { transform: none; }
  }
  .part3 { transform-origin: 11.5px 11.5px; animation: part3 var(--beat); }
  @keyframes part3 {
    15% { transform: none; }
    36% { transform: translateX(-0.16px) translateY(-0.16px); }
    46% { transform: translateX(-0.16px) translateY(-0.16px); }
    81% { transform: none; }
  }
  .part4 { transform-origin: 7.5px 16.5px; animation: part4 var(--beat); }
  @keyframes part4 {
    14% { transform: none; }
    35% { transform: translateX(-1.47px) translateY(1.47px); }
    45% { transform: translateX(-1.47px) translateY(1.47px); }
    80% { transform: none; }
  }
  .part5 { transform-origin: 17.5px 14.5px; animation: part5 var(--beat); }
  @keyframes part5 {
    18% { transform: none; }
    39% { transform: translateX(1.8px) translateY(0.82px); }
    49% { transform: translateX(1.8px) translateY(0.82px); }
    84% { transform: none; }
  }
  .trace-chart-scatter { stroke-dasharray: 9.84 37.14; animation: trace-chart-scatter var(--beat); }
  @keyframes trace-chart-scatter {
    0%, 12% {stroke-dashoffset:10.84;opacity:0 }
    18% {opacity:.9 }
    61% {stroke-dashoffset:-35.14;opacity:.65 }
    67%,100% {stroke-dashoffset:-37.14;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <circle class="part1" cx="7.5" cy="7.5" r=".5" fill="currentColor" />
        <circle class="part2" cx="18.5" cy="5.5" r=".5" fill="currentColor" />
        <circle class="part3" cx="11.5" cy="11.5" r=".5" fill="currentColor" />
        <circle class="part4" cx="7.5" cy="16.5" r=".5" fill="currentColor" />
        <circle class="part5" cx="17.5" cy="14.5" r=".5" fill="currentColor" />
        <path d="M3 3v16a2 2 0 0 0 2 2h16" />
        <path class="trace-chart-scatter tracer" d="M3 3v16a2 2 0 0 0 2 2h16" />
      </g>
      <path class="echo" d="M12 0v3m12 9h-3m-9 12v-3m-12-9h3M4 4l2 2m14-2-2 2M4 20l2-2m14 2-2-2" />
    </svg>
  )
}
