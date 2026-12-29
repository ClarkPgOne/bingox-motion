// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    10% { transform: none; }
    20% { transform: scale(1.15); }
    30% { transform: scale(.95); }
    40% { transform: scale(1.09); }
    57% { transform: none; }
  }
  .part1 { transform-origin: 12px 12px; animation: part1 var(--beat); }
  @keyframes part1 {
    0%,15%,77%,100% {fill:currentColor;fill-opacity:0 }
    37%,49% {fill:currentColor;fill-opacity:.35 }
  }
  .trace-audio-waveform { stroke-dasharray: 10 83.42; animation: trace-audio-waveform var(--beat); }
  @keyframes trace-audio-waveform {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-81.42;opacity:.65 }
    80%,100% {stroke-dashoffset:-83.42;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <g class="part1">
          <path d="M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2" />
          <path
            class="trace-audio-waveform tracer"
            d="M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2"
          />
        </g>
      </g>
    </svg>
  )
}
