// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 4px; animation: gesture var(--beat); }
  @keyframes gesture {
    16% { transform: rotate(16deg); }
    33% { transform: rotate(-13deg); }
    49% { transform: rotate(8deg); }
    62% { transform: rotate(-5deg); }
    78% { transform: none; }
  }
  .trace-signpost { stroke-dasharray: 10 48.42; animation: trace-signpost var(--beat); }
  @keyframes trace-signpost {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    71% {stroke-dashoffset:-46.42;opacity:.65 }
    77%,100% {stroke-dashoffset:-48.42;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M12 13v8" />
        <path d="M12 3v3" />
        <path
          class="wash"
          d="M2.354 10.354a1.207 1.207 0 0 1 0-1.708l2.06-2.06A2 2 0 0 1 5.828 6h12.344a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H5.828a2 2 0 0 1-1.414-.586z"
        />
        <path
          class="trace-signpost tracer"
          d="M2.354 10.354a1.207 1.207 0 0 1 0-1.708l2.06-2.06A2 2 0 0 1 5.828 6h12.344a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H5.828a2 2 0 0 1-1.414-.586z"
        />
      </g>
    </svg>
  )
}
