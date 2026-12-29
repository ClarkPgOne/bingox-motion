// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    15% { transform: none; }
    24% { transform: scale(1.065); }
    39% { transform: none; }
    49% { transform: scale(1.04); }
    62% { transform: none; }
  }
  .part1 { transform-origin: 19px 11.97px; animation: part1 var(--beat); }
  @keyframes part1 {
    0%,18%,80%,100% {fill:currentColor;fill-opacity:0 }
    40%,52% {fill:currentColor;fill-opacity:.35 }
  }
  .part2 { transform-origin: 9px 12px; animation: part2 var(--beat); }
  @keyframes part2 {
    0%,14%,76%,100% {fill:currentColor;fill-opacity:0 }
    36%,48% {fill:currentColor;fill-opacity:.35 }
  }
  .trace-video { stroke-dasharray: 10 49.31; animation: trace-video var(--beat); }
  @keyframes trace-video {
    0%, 10% {stroke-dashoffset:11;opacity:0 }
    16% {opacity:.9 }
    69% {stroke-dashoffset:-47.31;opacity:.65 }
    75%,100% {stroke-dashoffset:-49.31;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path
          class="part1"
          d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"
        />
        <g class="part2">
          <rect x="2" y="6" width="14" height="12" rx="2" />
          <rect class="trace-video tracer" x="2" y="6" width="14" height="12" rx="2" />
        </g>
      </g>
    </svg>
  )
}
