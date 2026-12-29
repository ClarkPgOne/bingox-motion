// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    10% { transform: none; }
    43% { transform: scale(1.04); }
    74% { transform: none; }
  }
  .beam { animation: beam var(--beat); }
  @keyframes beam {
    0%, 10%, 79%, 100% {opacity:0 }
    20%, 65% {opacity:1 }
    10% {transform:translateY(-9px) }
    79% {transform:translateY(9px) }
  }
  .trace-scan-barcode { stroke-dasharray: 2.8 12; animation: trace-scan-barcode var(--beat); }
  @keyframes trace-scan-barcode {
    0%, 12% {stroke-dashoffset:3.8;opacity:0 }
    18% {opacity:.9 }
    41% {stroke-dashoffset:-10;opacity:.65 }
    47%,100% {stroke-dashoffset:-12;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M3 7V5a2 2 0 0 1 2-2h2" />
        <path d="M17 3h2a2 2 0 0 1 2 2v2" />
        <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
        <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
        <path d="M8 7v10" />
        <path d="M12 7v10" />
        <path class="trace-scan-barcode tracer" d="M12 7v10" />
        <path d="M17 7v10" />
      </g>
      <path class="beam" d="M1 12h22" stroke-width="1.25" />
    </svg>
  )
}
