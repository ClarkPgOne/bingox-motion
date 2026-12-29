import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
.bell {transform-origin:12px 4px;animation:swing var(--beat)}
.clapper {transform-origin:12px 10px;animation:strike var(--beat)}
.left {animation:left var(--beat)}
.right {animation:right var(--beat)}
@keyframes swing {
  0%,8%,68%,100% {transform:none}
  18% {transform:rotate(23deg)}
  30% {transform:rotate(-19deg)}
  41% {transform:rotate(13deg)}
  51% {transform:rotate(-8deg)}
  60% {transform:rotate(3deg)}
}
@keyframes strike {
  0%,8%,71%,100% {transform:none}
  22% {transform:rotate(-27deg)}
  34% {transform:rotate(24deg)}
  45% {transform:rotate(-18deg)}
  55% {transform:rotate(12deg)}
  64% {transform:rotate(-6deg)}
}
@keyframes left {0%,12%,32%,54%,100% {opacity:0;transform:none} 21%,41% {opacity:1;transform:translateX(-1px)}}
@keyframes right {0%,23%,41%,63%,100% {opacity:0;transform:none} 31%,51% {opacity:1;transform:translateX(1px)}}
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="bell">
        <circle class="solid clapper" cx="12" cy="18" r="2.7" />
        <path class="wash" d="M5 17c3-4 .3-12 7-12s4 8 7 12q.5 1-1 1H6q-1.5 0-1-1Z" />
        <path d="M12 3v2" />
      </g>
      <path class="left" d="M5 5Q2 7 2 11" />
      <path class="right" d="M19 5q3 2 3 6" />
    </svg>
  )
}
