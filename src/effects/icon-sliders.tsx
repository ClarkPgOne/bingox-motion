import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
.high {animation:treble var(--beat)}
.mid {animation:mid var(--beat)}
.low {animation:bass var(--beat)}
@keyframes treble {0%,5%,91%,100% {transform:none} 23% {transform:translateX(11px)} 34%,64% {transform:translateX(9px)}}
@keyframes mid {0%,16%,97%,100% {transform:none} 37%,60% {transform:translateX(-10px)} 73% {transform:translateX(-4px)}}
@keyframes bass {0%,22%,89%,100% {transform:none} 31% {transform:translateX(-3px)} 49%,67% {transform:translateX(8px)}}
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 6h18M3 12h18M3 18h18" opacity=".6" />
      <circle class="paper high" cx="7" cy="6" r="2.3" />
      <circle class="paper mid" cx="16" cy="12" r="2.3" />
      <circle class="paper low" cx="10" cy="18" r="2.3" />
    </svg>
  )
}
