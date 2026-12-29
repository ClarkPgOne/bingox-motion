import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
.heart {transform-origin:12px 12px;animation:beat var(--beat)}
.pulse {stroke-width:1.6;stroke-dasharray:30 32;animation:trace var(--beat)}
@keyframes beat {
  19%,62% {transform:none}
  29% {transform:scale(.86,.92)}
  37% {transform:scale(1.13,1.09)}
  46% {transform:scale(.96)}
  52% {transform:scale(1.04)}
}
@keyframes trace {
  0%,6% {stroke-dashoffset:31}
  53%,62% {stroke-dashoffset:0}
  94%,100% {stroke-dashoffset:-31}
}
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="heart">
        <path
          class="wash"
          d="M12 20.5C10 19 2.5 14 2.5 8.8 2.5 3.5 8.5 1.8 12 6c3.5-4.2 9.5-2.5 9.5 2.8C21.5 14 14 19 12 20.5Z"
        />
        <path class="pulse" d="M2 12h6l2.4-4.3 3.2 8.4 2-4.1H22" />
      </g>
    </svg>
  )
}
