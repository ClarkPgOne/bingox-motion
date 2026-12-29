// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 16.5px 6.5px; stroke-dasharray: 30.14; animation: part1 var(--beat); }
  @keyframes part1 {
    0%, 16%, 70%, 100% {stroke-dashoffset:0 }
    30% {stroke-dashoffset:26.52;opacity:.32 }
    64% {stroke-dashoffset:0;opacity:1 }
  }
  .trace-folder-tree { stroke-dasharray: 8.16 31.14; animation: trace-folder-tree var(--beat); }
  @keyframes trace-folder-tree {
    0%, 15% {stroke-dashoffset:9.16;opacity:0 }
    21% {opacity:.9 }
    60% {stroke-dashoffset:-29.14;opacity:.65 }
    66%,100% {stroke-dashoffset:-31.14;opacity:0 }
  }
  .part3 { transform-origin: 5.5px 6px; stroke-dasharray: 7.14; animation: part3 var(--beat); }
  @keyframes part3 {
    0%, 10%, 64%, 100% {stroke-dashoffset:0 }
    24% {stroke-dashoffset:6.28;opacity:.32 }
    58% {stroke-dashoffset:0;opacity:1 }
  }
  .part4 { transform-origin: 5.5px 10.5px; stroke-dasharray: 20.14; animation: part4 var(--beat); }
  @keyframes part4 {
    0%, 11%, 65%, 100% {stroke-dashoffset:0 }
    25% {stroke-dashoffset:17.72;opacity:.32 }
    59% {stroke-dashoffset:0;opacity:1 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="part1">
        <path d="M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z" />
        <path
          class="trace-folder-tree tracer"
          d="M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z"
        />
      </g>
      <path
        class="wash"
        d="M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z"
      />
      <path class="part3" d="M3 5a2 2 0 0 0 2 2h3" />
      <path class="part4" d="M3 3v13a2 2 0 0 0 2 2h3" />
    </svg>
  )
}
