import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
.plane {transform-origin:12px 12px;animation:launch var(--beat)}
.wake {stroke-dasharray:13;animation:trail var(--beat)}
@keyframes launch {
  0%,7%,96%,100% {transform:none;opacity:1}
  24% {transform:translate(-2px,2px) rotate(-10deg)}
  39% {transform:translate(3px,-3px) scale(.95);opacity:1}
  58% {transform:translate(15px,-15px) scale(.18);opacity:0}
  59%,66% {transform:translate(-10px,10px) scale(.4);opacity:0}
  87% {transform:translate(.75px,-.75px) scale(1.05);opacity:1}
}
@keyframes trail {0%,26% {stroke-dashoffset:13;opacity:0} 43% {stroke-dashoffset:0;opacity:1} 72%,100% {stroke-dashoffset:-13;opacity:0}}
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="wake" d="m2 16 5-5m-1 11 7-7m-11 6 8-8" stroke-width="1.35" />
      <g class="plane">
        <path class="wash" d="M2.5 10 21 3l-7 18-3.7-7.4Z" />
        <path d="M10.3 13.6 21 3" />
      </g>
    </svg>
  )
}
