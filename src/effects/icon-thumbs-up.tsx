// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 5px 18px; animation: gesture var(--beat); }
  @keyframes gesture {
    12% { transform: rotate(12deg); }
    34% { transform: rotate(-16deg) translateY(-1px); }
    46% { transform: rotate(4deg); }
    63% { transform: none; }
  }
  .part1 { transform-origin: 11.91px 12px; animation: part1 var(--beat); }
  @keyframes part1 {
    0%,15%,77%,100% {fill:currentColor;fill-opacity:0 }
    37%,49% {fill:currentColor;fill-opacity:.35 }
  }
  .trace-thumbs-up { stroke-dasharray: 10 72.79; animation: trace-thumbs-up var(--beat); }
  @keyframes trace-thumbs-up {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-70.79;opacity:.65 }
    80%,100% {stroke-dashoffset:-72.79;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <g class="part1">
          <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
          <path
            class="trace-thumbs-up tracer"
            d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"
          />
        </g>
        <path d="M7 10v12" />
      </g>
    </svg>
  )
}
