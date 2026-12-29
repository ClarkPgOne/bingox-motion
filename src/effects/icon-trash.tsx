import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
.lid {transform-origin:4px 6px;animation:lift var(--beat)}
.scrap {transform-origin:12px 6px;animation:toss var(--beat)}
.bin {transform-origin:12px 21px;animation:dip var(--beat)}
@keyframes lift {
  0%,7%,73%,91%,100% {transform:none}
  25%,48% {transform:translateY(-1px) rotate(-49deg)}
  79% {transform:rotate(-7deg)}
}
@keyframes toss {
  0%,21% {opacity:0;transform:translate(10px,-5px) rotate(135deg) scale(.2)}
  31% {opacity:1;transform:translate(5px,-6px) rotate(56deg)}
  42% {opacity:1;transform:translate(0,-3px) rotate(-36deg)}
  56%,100% {opacity:0;transform:translateY(10px) rotate(-195deg) scale(.4)}
}
@keyframes dip {50%,73% {transform:none} 59% {transform:scaleY(.82)} 66% {transform:scaleY(1.04)}}
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="lid" d="M3 6h18M9 6V4q0-1 1-1h4q1 0 1 1v2" />
      <path class="scrap solid" d="m9 5 3-2 3 2-1 4-4-1Z" />
      <g class="bin">
        <path class="wash" d="M5 6h14l-1 13q-.2 2-2 2H8q-1.8 0-2-2Z" />
        <path d="m9.5 10 .5 7m4.5-7-.5 7" />
      </g>
    </svg>
  )
}
