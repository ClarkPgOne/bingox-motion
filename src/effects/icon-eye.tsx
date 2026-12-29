import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
.lids {transform-origin:12px 12px;animation:blink var(--beat)}
.iris {animation:glance var(--beat)}
.lash {animation:lash var(--beat)}
@keyframes glance {0%,6%,56%,100% {transform:none} 18%,24% {transform:translateX(-3px)} 36%,43% {transform:translateX(3px)}}
@keyframes blink {0%,56%,82%,100% {transform:none} 64%,68% {transform:scaleY(0)}}
@keyframes lash {0%,60%,76%,100% {opacity:0} 64%,68% {opacity:1}}
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="lids">
        <path class="wash" d="M2 12Q6.4 5 12 5q5.6 0 10 7-4.4 7-10 7T2 12Z" />
        <g class="iris">
          <circle class="solid" cx="12" cy="12" r="3.6" />
          <circle class="paper" cx="13.1" cy="10.8" r="1.1" stroke="none" />
        </g>
      </g>
      <path class="lash" d="M3 12q9 4 18 0" />
    </svg>
  )
}
