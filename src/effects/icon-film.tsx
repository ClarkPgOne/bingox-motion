// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .trace-film { stroke-dasharray: 10 69.31; animation: trace-film var(--beat); }
  @keyframes trace-film {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-67.31;opacity:.65 }
    80%,100% {stroke-dashoffset:-69.31;opacity:0 }
  }
  .part2 { transform-origin: 7px 12px; animation: part2 var(--beat); }
  @keyframes part2 {
    13% { transform: none; }
    34% { transform: translateY(2.6px); }
    42% { transform: translateY(2.6px); }
    78% { transform: none; }
  }
  .part3 { transform-origin: 5px 7.5px; animation: part3 var(--beat); }
  @keyframes part3 {
    10% { transform: none; }
    31% { transform: translateY(2.6px); }
    39% { transform: translateY(2.6px); }
    75% { transform: none; }
  }
  .part4 { transform-origin: 12px 12px; animation: part4 var(--beat); }
  @keyframes part4 {
    15% { transform: none; }
    36% { transform: translateY(2.6px); }
    44% { transform: translateY(2.6px); }
    80% { transform: none; }
  }
  .part5 { transform-origin: 5px 16.5px; animation: part5 var(--beat); }
  @keyframes part5 {
    13% { transform: none; }
    34% { transform: translateY(2.6px); }
    42% { transform: translateY(2.6px); }
    78% { transform: none; }
  }
  .part6 { transform-origin: 17px 12px; animation: part6 var(--beat); }
  @keyframes part6 {
    17% { transform: none; }
    38% { transform: translateY(2.6px); }
    46% { transform: translateY(2.6px); }
    82% { transform: none; }
  }
  .part7 { transform-origin: 19px 7.5px; animation: part7 var(--beat); }
  @keyframes part7 {
    17% { transform: none; }
    38% { transform: translateY(2.6px); }
    46% { transform: translateY(2.6px); }
    82% { transform: none; }
  }
  .part8 { transform-origin: 19px 16.5px; animation: part8 var(--beat); }
  @keyframes part8 {
    20% { transform: none; }
    41% { transform: translateY(2.6px); }
    49% { transform: translateY(2.6px); }
    85% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <rect class="wash" width="18" height="18" x="3" y="3" rx="2" />
      <rect class="trace-film tracer" width="18" height="18" x="3" y="3" rx="2" />
      <path class="part2" d="M7 3v18" />
      <path class="part3" d="M3 7.5h4" />
      <path class="part4" d="M3 12h18" />
      <path class="part5" d="M3 16.5h4" />
      <path class="part6" d="M17 3v18" />
      <path class="part7" d="M17 7.5h4" />
      <path class="part8" d="M17 16.5h4" />
    </svg>
  )
}
