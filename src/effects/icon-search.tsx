import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
.lens {animation:sweep var(--beat);transform-origin:10.5px 10.5px}
.target {animation:focus var(--beat);transform-origin:10.5px 10.5px}
.dot {animation:hit var(--beat);transform-origin:10.5px 10.5px}
@keyframes sweep {
  0%,50%,100% {transform:none}
  16% {transform:translate(-3px,1px) rotate(20deg)}
  34% {transform:translate(4px,-1px) rotate(-18deg)}
}
@keyframes focus {0%,38%,95%,100% {transform:scale(1.3);opacity:0} 55%,76% {transform:scale(.8);opacity:1}}
@keyframes hit {0%,44%,92%,100% {transform:scale(0)} 59% {transform:scale(1.45)} 69%,78% {transform:none}}
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="lens">
        <path d="m16 16 5.5 5.5" stroke-width="2.6" />
        <circle class="wash" cx="10.5" cy="10.5" r="7.5" />
        <path class="target" stroke-width="1.35" d="M10.5 5.5V7m0 7v1.5M5.5 10.5H7m7 0h1.5" />
      </g>
      <circle class="dot solid" cx="10.5" cy="10.5" r="1.5" />
    </svg>
  )
}
