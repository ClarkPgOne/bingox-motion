import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
.upper {transform-origin:4px 6px;animation:up var(--beat)}
.lower {transform-origin:4px 18px;animation:down var(--beat)}
.shaft {animation:pull var(--beat)}
@keyframes up {0%,8%,96%,100% {transform:none} 32%,67% {transform:translateY(6px) rotate(-45deg) scaleX(.58)}}
@keyframes down {0%,12%,92%,100% {transform:none} 36%,63% {transform:translateY(-6px) rotate(45deg) scaleX(.58)}}
@keyframes pull {0%,10%,100% {transform:none} 22% {transform:translateX(-2px)} 35%,65% {transform:none} 82% {transform:translateX(1px)}}
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="upper" d="M4 6h16" />
      <path class="shaft" d="M4 12h16" />
      <path class="lower" d="M4 18h16" />
    </svg>
  )
}
