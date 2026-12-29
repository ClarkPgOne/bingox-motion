// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .part1 { transform-origin: 20px 5px; animation: part1 var(--beat); }
  @keyframes part1 {
    9% { transform: none; }
    24% { transform: scale(.5) rotate(-28deg); }
    46% { transform: scale(1.22) rotate(50deg); }
    62% { transform: scale(1) rotate(90deg); }
    100% { transform: scale(1) rotate(90deg); }
  }
  .part2 { transform-origin: 20px 5px; animation: part2 var(--beat); }
  @keyframes part2 {
    9% { transform: none; }
    24% { transform: scale(.5) rotate(-28deg); }
    46% { transform: scale(1.22) rotate(50deg); }
    62% { transform: scale(1) rotate(90deg); }
    100% { transform: scale(1) rotate(90deg); }
  }
  .trace-moon-star { stroke-dasharray: 10 61.78; animation: trace-moon-star var(--beat); }
  @keyframes trace-moon-star {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    74% {stroke-dashoffset:-59.78;opacity:.65 }
    80%,100% {stroke-dashoffset:-61.78;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="part1" d="M18 5h4" />
      <path class="part2" d="M20 3v4" />
      <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
      <path
        class="trace-moon-star tracer"
        d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"
      />
    </svg>
  )
}
