import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
.pin {transform-origin:12px 12px;animation:pin var(--beat)}
.impact {transform-origin:12px 21px;animation:impact var(--beat)}
@keyframes pin {
  0%,100% {transform:rotate(37deg)}
  18% {transform:translateY(-2px) rotate(44deg)}
  35% {transform:translateY(1px) scaleY(.91)}
  44% {transform:translateY(-.5px) rotate(-6deg)}
  54%,75% {transform:rotate(0deg)}
}
@keyframes impact {
  0%,30%,96%,100% {transform:scaleX(0);opacity:0}
  41% {transform:scaleX(1.28);opacity:1}
  53%,75% {transform:scaleX(1);opacity:1}
}
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="impact" d="M7 21h10" />
      <g class="pin">
        <path d="M12 14v7" />
        <path class="wash" d="M7 3h10l-1.5 2v4l3 3v2h-13v-2l3-3V5Z" />
        <path d="M9 5h6" />
      </g>
    </svg>
  )
}
