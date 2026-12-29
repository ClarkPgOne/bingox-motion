import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
.marker,.ripple,.shadow {transform-origin:12px 20px}
.marker {animation:hop var(--beat)}
.ripple {animation:ripple var(--beat)}
.shadow {opacity:.25;animation:shadow var(--beat)}
@keyframes hop {
  0%,59%,100% {transform:none}
  21% {transform:translateY(-5.5px) scale(.9,.96)}
  35% {transform:scale(1.14,.76)}
  46% {transform:translateY(-1.5px) scale(.94,1.06)}
  53% {transform:scale(1.03,.94)}
}
@keyframes ripple {0%,32% {transform:scale(.12);opacity:0} 42% {opacity:.85} 75%,100% {transform:scale(1.25);opacity:0}}
@keyframes shadow {21% {transform:scale(.55);opacity:.1} 35% {transform:scale(1.25);opacity:.35} 56% {transform:none;opacity:.25}}
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <ellipse class="ripple" cx="12" cy="20" rx="9" ry="2.4" />
      <ellipse class="solid shadow" cx="12" cy="20" rx="4.5" ry="1.2" />
      <g class="marker">
        <path class="wash" d="M19 9.5c0 4.1-7 10.5-7 10.5S5 13.6 5 9.5a7 7 0 0 1 14 0Z" />
        <circle class="paper" cx="12" cy="9.5" r="2.4" />
      </g>
    </svg>
  )
}
