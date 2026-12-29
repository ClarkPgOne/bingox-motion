import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .rim { transform-origin:12px 12px; stroke-dasharray:56.55; animation:closeRing var(--beat) }
  .done { stroke-dasharray:14; animation:tick var(--beat) }
  @keyframes closeRing {
    0% { transform:rotate(-90deg); stroke-dashoffset:0 }
    17% { transform:rotate(15deg); stroke-dashoffset:46 }
    55% { transform:rotate(270deg) scale(1); stroke-dashoffset:0 }
    61% { transform:rotate(270deg) scale(1.09) }
    70%,100% { transform:rotate(270deg) }
  }
  @keyframes tick {
    0%,78%,100% { stroke-dashoffset:0; opacity:1 }
    13%,55% { stroke-dashoffset:14; opacity:0 }
    59% { opacity:1 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <circle class="wash" opacity=".34" cx="12" cy="12" r="9" />
      <circle class="rim" cx="12" cy="12" r="9" />
      <path class="done" d="m7.6 12.2 3 3.1 5.9-6.3" stroke-width="2.1" />
    </svg>
  )
}
