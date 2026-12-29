// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 6.5px 10px; animation: part1 var(--beat); }
  @keyframes part1 {
    12% { transform: none; }
    33% { transform: translateY(-2.8px); }
    51% { transform: translateY(-2.8px); }
    82% { transform: none; }
  }
  .part2 { transform-origin: 17.5px 14px; animation: part2 var(--beat); }
  @keyframes part2 {
    18% { transform: none; }
    39% { transform: translateY(2.8px); }
    57% { transform: translateY(2.8px); }
    88% { transform: none; }
  }
  .trace-footprints { stroke-dasharray: 10 40.33; animation: trace-footprints var(--beat); }
  @keyframes trace-footprints {
    0%, 15% {stroke-dashoffset:11;opacity:0 }
    21% {opacity:.9 }
    67% {stroke-dashoffset:-38.33;opacity:.65 }
    73%,100% {stroke-dashoffset:-40.33;opacity:0 }
  }
  .part3 { transform-origin: 18px 17px; animation: part3 var(--beat); }
  @keyframes part3 {
    19% { transform: none; }
    40% { transform: translateY(2.8px); }
    58% { transform: translateY(2.8px); }
    89% { transform: none; }
  }
  .part4 { transform-origin: 6px 13px; animation: part4 var(--beat); }
  @keyframes part4 {
    12% { transform: none; }
    33% { transform: translateY(-2.8px); }
    51% { transform: translateY(-2.8px); }
    82% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path
        class="part1"
        d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"
      />
      <g class="part2">
        <path
          class="wash"
          d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"
        />
        <path
          class="trace-footprints tracer"
          d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"
        />
      </g>
      <path class="part3" d="M16 17h4" />
      <path class="part4" d="M4 13h4" />
    </svg>
  )
}
