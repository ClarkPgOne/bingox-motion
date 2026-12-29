import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
.flap {fill:var(--wash);transform-origin:12px 20px;animation:open var(--beat)}
.sheet {transform-origin:12px 19px;animation:peek var(--beat)}
@keyframes open {
  0%,9%,94%,100% {transform:none}
  28%,74% {transform:scale(1.07,.67) skewX(-7deg)}
}
@keyframes peek {
  0%,16%,84%,100% {transform:none}
  40% {transform:translateY(-7.5px) rotate(9deg)}
  54%,62% {transform:translateY(-6px) rotate(6deg)}
}
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="wash" d="M2.5 17V6a2 2 0 0 1 2-2h5L12 7h7a2 2 0 0 1 2 2v8" />
      <g class="sheet">
        <rect class="paper" x="6" y="9.5" width="12" height="10" rx="1.4" />
        <path d="M9 13h6m-6 3h3" stroke-width="1.3" />
      </g>
      <path
        class="flap"
        d="M2.5 18v-7a1.5 1.5 0 0 1 1.5-1.5h16a1.5 1.5 0 0 1 1.5 1.5v7a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2Z"
      />
    </svg>
  )
}
