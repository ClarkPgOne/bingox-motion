import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
.body {animation:press var(--beat)}
.lens {transform-origin:12px 13px;animation:focus var(--beat)}
.flash {transform-origin:21px 6px;animation:flash var(--beat)}
@keyframes press {29%,52% {transform:none} 38% {transform:translateY(1.5px)} 44% {transform:translateY(-.5px)}}
@keyframes focus {0%,8%,62%,100% {transform:none} 19% {transform:scale(1.5)} 27% {transform:scale(.75)} 34% {transform:scale(1.3)} 39% {transform:scale(.1)} 51% {transform:scale(1.35)}}
@keyframes flash {0%,33%,59%,100% {transform:scale(0);opacity:0} 39% {transform:translateY(-2.5px) scale(1.25);opacity:1} 52% {transform:translateY(-2.5px) scale(1.7);opacity:0}}
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="body">
        <path
          class="wash"
          d="M2 9a2 2 0 0 1 2-2h3l1.8-3h6.4L17 7h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z"
        />
        <circle class="paper" cx="12" cy="13" r="4" />
        <circle class="solid lens" cx="12" cy="13" r="2" />
        <path d="M18 10h.6" />
      </g>
      <path class="flash" d="M18 6h6m-3-3v6m-2.1-5.1 4.2 4.2m0-4.2-4.2 4.2" />
    </svg>
  )
}
