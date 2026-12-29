import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
.outline {animation:ghost var(--beat)}
.ribbon {transform-origin:12px 4px;animation:thread var(--beat)}
.glint {stroke-dasharray:6;animation:glint var(--beat)}
@keyframes ghost {0%,9%,93%,100% {opacity:1} 23%,77% {opacity:.18}}
@keyframes thread {
  0%,7%,97%,100% {transform:scaleY(0)}
  30% {transform:skewX(7deg) scaleY(1.14)}
  41% {transform:skewX(-6deg) scaleY(.93)}
  51% {transform:skewX(3deg) scaleY(1.03)}
  61%,73% {transform:none}
}
@keyframes glint {0%,26% {stroke-dashoffset:6} 47%,69% {stroke-dashoffset:0} 84%,100% {stroke-dashoffset:-6}}
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="outline" d="M6 4h12v17l-6-4-6 4Z" />
      <path class="ribbon solid" d="M6 4h12v17l-6-4-6 4Z" />
      <path d="M3 4h18" stroke-width="2.3" />
      <path class="glint" d="M10 8h4" stroke="var(--paper)" />
    </svg>
  )
}
