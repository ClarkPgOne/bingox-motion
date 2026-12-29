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
  .part1 { transform-origin: 11.5px 14.5px; animation: part1 var(--beat); }
  @keyframes part1 {
    15% { transform: none; }
    36% { transform: translateX(-0.16px) translateY(0.82px); }
    46% { transform: translateX(-0.16px) translateY(0.82px); }
    81% { transform: none; }
  }
  .part2 { transform-origin: 13.12px 18.96px; animation: part2 var(--beat); }
  @keyframes part2 {
    17% { transform: none; }
    38% { transform: translateX(0.37px) translateY(2.27px); }
    48% { transform: translateX(0.37px) translateY(2.27px); }
    83% { transform: none; }
  }
  .part3 { transform-origin: 11.71px 11.71px; animation: part3 var(--beat); }
  @keyframes part3 {
    15% { transform: none; }
    36% { transform: translateX(-0.1px) translateY(-0.1px); }
    46% { transform: translateX(-0.1px) translateY(-0.1px); }
    81% { transform: none; }
  }
  .part4 { transform-origin: 18.38px 13.22px; animation: part4 var(--beat); }
  @keyframes part4 {
    18% { transform: none; }
    39% { transform: translateX(2.08px) translateY(0.4px); }
    49% { transform: translateX(2.08px) translateY(0.4px); }
    84% { transform: none; }
  }
  .trace-pizza { stroke-dasharray: 10 64.87; animation: trace-pizza var(--beat); }
  @keyframes trace-pizza {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-62.87;opacity:.65 }
    80%,100% {stroke-dashoffset:-64.87;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path class="part1" d="m12 14-1 1" />
        <path class="part2" d="m13.75 18.25-1.25 1.42" />
        <path class="part3" d="M17.775 5.654a15.68 15.68 0 0 0-12.121 12.12" />
        <path class="part4" d="M18.8 9.3a1 1 0 0 0 2.1 7.7" />
        <path
          class="wash"
          d="M21.964 20.732a1 1 0 0 1-1.232 1.232l-18-5a1 1 0 0 1-.695-1.232A19.68 19.68 0 0 1 15.732 2.037a1 1 0 0 1 1.232.695z"
        />
        <path
          class="trace-pizza tracer"
          d="M21.964 20.732a1 1 0 0 1-1.232 1.232l-18-5a1 1 0 0 1-.695-1.232A19.68 19.68 0 0 1 15.732 2.037a1 1 0 0 1 1.232.695z"
        />
      </g>
    </svg>
  )
}
