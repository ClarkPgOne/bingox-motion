import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
.key {transform-origin:12px 15px;animation:key var(--beat)}
.shackle {transform-origin:7.5px 12px;animation:release var(--beat)}
@keyframes key {0%,8%,96%,100% {transform:none} 22%,74% {transform:rotate(90deg)}}
@keyframes release {
  0%,18%,94%,100% {transform:none}
  29% {transform:translateY(-3.4px)}
  34% {transform:translateY(-2.5px)}
  51%,68% {transform:translateY(-2px) scaleX(-.75)}
  84% {transform:translateY(-2.5px)}
}
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="shackle">
        <path d="M7.5 12V8a4.5 4.5 0 1 1 9 0v4" />
      </g>
      <rect class="wash" x="4" y="10.5" width="16" height="11" rx="3" />
      <g class="key">
        <circle class="solid" cx="12" cy="15" r="1.6" />
        <path d="M12 15v2.6" />
      </g>
    </svg>
  )
}
