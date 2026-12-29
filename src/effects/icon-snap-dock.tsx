import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .left { --gap:-1.7px; animation:makeRoom var(--beat) }
  .right { --gap:1.7px; animation:makeRoom var(--beat) }
  .tile { transform-origin:8.25px 6.25px; animation:dock var(--beat) }
  @keyframes makeRoom {
    0%,26%,91%,100% { transform:translateX(0) }
    45% { transform:translateX(var(--gap)) }
    54%,74% { transform:translateX(calc(.74 * var(--gap))) }
  }
  @keyframes dock {
    0%,9%,100% { transform:rotate(-8deg) }
    28% { transform:translate(5.5px,-1px) rotate(18deg) }
    40% { transform:translate(4.4px,3px) rotate(6deg) scale(.85) }
    50% { transform:translate(3.75px,10.5px) scale(.81,.64) }
    57%,72% { transform:translate(3.75px,9.5px) scale(.74) }
    87% { transform:translate(2px,.8px) rotate(-12deg) }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="wash" d="M2 14.5v4a2.5 2.5 0 0 0 2.5 2.5h15a2.5 2.5 0 0 0 2.5-2.5v-4" />
      <circle class="solid left" cx="7.5" cy="16" r="1.7" />
      <circle class="solid right" cx="16.5" cy="16" r="1.7" />
      <rect class="tile wash" x="5" y="3" width="6.5" height="6.5" rx="1.5" />
    </svg>
  )
}
