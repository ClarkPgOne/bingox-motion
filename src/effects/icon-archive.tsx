import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
.case {transform-origin:12px 20px;animation:settle var(--beat)}
.lid {transform-origin:3px 8px;animation:lid var(--beat)}
.grip, .catch {transform-origin:12px 13px}
.grip {animation:grip var(--beat)}
.catch {animation:catch var(--beat)}
@keyframes lid {
  0%,8%,44%,64%,100% {transform:rotate(0)}
  24%,30% {transform:rotate(-19deg)}
  49% {transform:rotate(-3deg)}
}
@keyframes settle {44% {transform:none} 49% {transform:scale(1.07,.86)} 58% {transform:scale(.99,1.025)} 66% {transform:none}}
@keyframes grip {0%,41%,94%,100% {transform:none} 56%,79% {transform:scaleX(0)}}
@keyframes catch {0%,49%,90%,100% {transform:scale(0)} 61% {transform:scale(1.28)} 69%,76% {transform:scale(1)}}
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="case">
        <path class="wash" d="M4 8h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" />
        <path class="grip" d="M9 13h6" />
        <circle class="solid catch" cx="12" cy="13" r="1.6" />
        <rect class="paper lid" x="2.5" y="4" width="19" height="4.5" rx="1.35" />
      </g>
    </svg>
  )
}
