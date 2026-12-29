import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
.rays,.sun {transform-origin:12px 12px}
.rays {animation:rays var(--beat)}
.sun {animation:disc var(--beat)}
.shade {stroke:none;fill:var(--paper);transform-origin:16.5px 8px;animation:shade var(--beat)}
.stars {transform-origin:17px 5px;animation:stars var(--beat)}
@keyframes rays {0%,10%,94%,100% {transform:none} 35%,69% {transform:rotate(90deg) scale(.42)}}
@keyframes disc {0%,14%,92%,100% {transform:none} 41%,67% {transform:scale(1.55)}}
@keyframes shade {0%,13%,93%,100% {transform:translate(6px,-6px) scale(0)} 41%,67% {transform:none}}
@keyframes stars {0%,28%,82%,100% {transform:scale(0) rotate(-45deg)} 43% {transform:scale(1.18)} 49%,67% {transform:none}}
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path
        class="rays"
        d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"
      />
      <circle class="solid sun" cx="12" cy="12" r="5.5" />
      <circle class="shade" cx="16.5" cy="8" r="7.5" />
      <path class="stars" d="M17 2.8v4.4M14.8 5h4.4M21 9v2m-1-1h2" />
    </svg>
  )
}
