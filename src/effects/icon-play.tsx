import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
.first {animation:first var(--beat)}
.second {animation:second var(--beat)}
@keyframes first {
  0%,10%,90%,100% {clip-path:polygon(24% 11%,57% 31%,57% 69%,24% 89%)}
  36%,65% {clip-path:polygon(22% 15%,40% 15%,40% 85%,22% 85%)}
}
@keyframes second {
  0%,10%,90%,100% {clip-path:polygon(56% 30.5%,88% 50%,88% 50%,56% 69.5%)}
  40%,62% {clip-path:polygon(60% 15%,78% 15%,78% 85%,60% 85%)}
}
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <rect class="solid first" x="0" y="0" width="24" height="24" />
      <rect class="solid second" x="0" y="0" width="24" height="24" />
    </svg>
  )
}
