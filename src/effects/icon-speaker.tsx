import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
.cone {transform-origin:3px 12px;animation:pump var(--beat)}
.near,.far {transform-origin:12px 12px}
.near {animation:near var(--beat)}
.far {animation:far var(--beat)}
@keyframes pump {0%,6%,34%,65%,100% {transform:none} 16%,47% {transform:scale(1.17,1.14)} 25%,55% {transform:scale(.91,.96)}}
@keyframes near {0%,10%,40%,72%,100% {transform:scale(.75);opacity:.35} 23%,55% {transform:scale(1.1);opacity:1}}
@keyframes far {0%,21%,52%,86%,100% {transform:scale(.85);opacity:.25} 37%,69% {transform:scale(1.1);opacity:1}}
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="wash cone" d="M3 9h4l5-4v14l-5-4H3Z" />
      <path class="near" d="M15.5 8.5q3.5 3.5 0 7" />
      <path class="far" d="M18.5 5q7 7 0 14" />
    </svg>
  )
}
