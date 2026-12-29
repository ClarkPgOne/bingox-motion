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
  .trace-fingerprint-pattern { stroke-dasharray: 4.08 16.57; animation: trace-fingerprint-pattern var(--beat); }
  @keyframes trace-fingerprint-pattern {
    0%, 13% {stroke-dashoffset:5.08;opacity:0 }
    19% {opacity:.9 }
    46% {stroke-dashoffset:-14.57;opacity:.65 }
    52%,100% {stroke-dashoffset:-16.57;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" />
        <path d="M14 13.12c0 2.38 0 6.38-1 8.88" />
        <path d="M17.29 21.02c.12-.6.43-2.3.5-3.02" />
        <path d="M2 12a10 10 0 0 1 18-6" />
        <path d="M2 16h.01" />
        <path d="M21.8 16c.2-2 .131-5.354 0-6" />
        <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" />
        <path d="M8.65 22c.21-.66.45-1.32.57-2" />
        <path d="M9 6.8a6 6 0 0 1 9 5.2v2" />
        <path class="trace-fingerprint-pattern tracer" d="M9 6.8a6 6 0 0 1 9 5.2v2" />
      </g>
      <path class="beam" d="M1 12h22" stroke-width="1.25" />
    </svg>
  )
}
