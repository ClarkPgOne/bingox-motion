import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
.page {transform-origin:12px 12px;animation:sheet var(--beat)}
.clip {transform-origin:12px 5px;animation:clamp var(--beat)}
.check {stroke-dasharray:12;animation:sign var(--beat)}
@keyframes sheet {
  0%,8%,100% {transform:translate(5px,-5px) rotate(24deg) scale(.6);opacity:0}
  19% {opacity:1}
  31%,81% {transform:none;opacity:1}
  94% {transform:translateY(2px) scale(.8);opacity:0}
}
@keyframes clamp {0%,6%,46%,100% {transform:none} 18%,26% {transform:translateY(-2px)} 34% {transform:translateY(1px) scaleX(1.15)}}
@keyframes sign {0%,32% {stroke-dashoffset:12} 58%,76% {stroke-dashoffset:0} 94%,100% {stroke-dashoffset:-12}}
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <rect class="wash" x="4" y="5" width="16" height="16" rx="2.5" />
      <rect class="paper page" x="6.4" y="6" width="11.2" height="12.4" rx="1" stroke="none" />
      <rect class="paper clip" x="8" y="3" width="8" height="4" rx="1.4" />
      <path class="check" d="m8.5 13 2.4 2.4 4.7-5" />
    </svg>
  )
}
