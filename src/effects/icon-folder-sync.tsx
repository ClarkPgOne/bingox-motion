// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .pivot { transform-origin: 17px 16px; animation: pivot var(--beat); }
  @keyframes pivot {
    8% { transform: none; }
    85% { transform: rotate(360deg); }
    100% { transform: rotate(360deg); }
  }
  .trace-folder-sync { stroke-dasharray: 10 47.18; animation: trace-folder-sync var(--beat); }
  @keyframes trace-folder-sync {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    70% {stroke-dashoffset:-45.18;opacity:.65 }
    76%,100% {stroke-dashoffset:-47.18;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v.5" />
      <path
        class="trace-folder-sync tracer"
        d="M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v.5"
      />
      <path class="pivot" d="M12 10v4h4" />
      <path class="pivot" d="m12 14 1.535-1.605a5 5 0 0 1 8 1.5" />
      <path class="pivot" d="M22 22v-4h-4" />
      <path class="pivot" d="m22 18-1.535 1.605a5 5 0 0 1-8-1.5" />
    </svg>
  )
}
