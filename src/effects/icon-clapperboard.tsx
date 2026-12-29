// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 6px 18px; animation: gesture var(--beat); }
  @keyframes gesture {
    10% { transform: none; }
    36% { transform: rotate(-13deg); }
    60% { transform: rotate(-13deg); }
    74% { transform: rotate(5deg); }
    86% { transform: none; }
  }
  .part1 { transform-origin: 13.81px 5.44px; animation: part1 var(--beat); }
  @keyframes part1 {
    14% { transform: none; }
    35% { transform: rotate(-16deg); }
    43% { transform: rotate(-16deg); }
    79% { transform: none; }
  }
  .part2 { transform-origin: 11.11px 6.51px; animation: part2 var(--beat); }
  @keyframes part2 {
    13% { transform: none; }
    34% { transform: rotate(-16deg); }
    42% { transform: rotate(-16deg); }
    78% { transform: none; }
  }
  .trace-clapperboard { stroke-dasharray: 10 56.28; animation: trace-clapperboard var(--beat); }
  @keyframes trace-clapperboard {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-54.28;opacity:.65 }
    80%,100% {stroke-dashoffset:-56.28;opacity:0 }
  }
  .part4 { transform-origin: 7.73px 7.23px; animation: part4 var(--beat); }
  @keyframes part4 {
    12% { transform: none; }
    33% { transform: rotate(-16deg); }
    41% { transform: rotate(-16deg); }
    77% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path class="part1" d="m12.296 3.464 3.02 3.956" />
        <path
          class="part2"
          d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z"
        />
        <path class="wash" d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <path class="trace-clapperboard tracer" d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <path class="part4" d="m6.18 5.276 3.1 3.899" />
      </g>
    </svg>
  )
}
