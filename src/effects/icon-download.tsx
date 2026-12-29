import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
.arrow {transform-origin:12px 15px;animation:drop var(--beat)}
.tray {animation:spring var(--beat)}
.progress {transform-origin:12px 15px;animation:spread var(--beat)}
@keyframes drop {
  0%,8%,100% {transform:none;opacity:1}
  21% {transform:translateY(-2px)}
  39% {transform:translateY(3px) scale(.9,.75);opacity:1}
  48%,72% {transform:translateY(1px) scale(0);opacity:0}
  74% {transform:translateY(-5px) scale(.6);opacity:0}
  94% {transform:none;opacity:1}
}
@keyframes spring {33%,62% {transform:none} 42% {transform:translateY(2px)} 51% {transform:translateY(-.8px)}}
@keyframes spread {0%,42%,87%,100% {transform:scaleX(0);opacity:0} 51% {opacity:1} 62%,73% {transform:scaleX(1);opacity:1}}
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="tray" d="M3 15v3a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3" />
      <g class="arrow">
        <path d="M12 3v12m-5-5 5 5 5-5" />
      </g>
      <path class="progress" d="M7 15h10" stroke-width="2.5" />
    </svg>
  )
}
