// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .trace-cloud-rain { stroke-dasharray: 10 40.66; animation: trace-cloud-rain var(--beat); }
  @keyframes trace-cloud-rain {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    64% {stroke-dashoffset:-38.66;opacity:.65 }
    70%,100% {stroke-dashoffset:-40.66;opacity:0 }
  }
  .part2 { transform-origin: 16px 17px; animation: part2 var(--beat); }
  @keyframes part2 {
    0%, 21%, 82%, 100% {opacity:.2;transform:none }
    22% {transform:translateY(-3px);opacity:0 }
    41% {opacity:1;transform:translate(0px,0) }
    65% {transform:translateY(3px);opacity:0 }
  }
  .part3 { transform-origin: 8px 17px; animation: part3 var(--beat); }
  @keyframes part3 {
    0%, 21%, 82%, 100% {opacity:.2;transform:none }
    22% {transform:translateY(-3px);opacity:0 }
    41% {opacity:1;transform:translate(0px,0) }
    65% {transform:translateY(3px);opacity:0 }
  }
  .part4 { transform-origin: 12px 19px; animation: part4 var(--beat); }
  @keyframes part4 {
    0%, 11%, 72%, 100% {opacity:.2;transform:none }
    12% {transform:translateY(-3px);opacity:0 }
    31% {opacity:1;transform:translate(0px,0) }
    55% {transform:translateY(3px);opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
      <path
        class="trace-cloud-rain tracer"
        d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"
      />
      <path class="part2" d="M16 14v6" />
      <path class="part3" d="M8 14v6" />
      <path class="part4" d="M12 16v6" />
    </svg>
  )
}
