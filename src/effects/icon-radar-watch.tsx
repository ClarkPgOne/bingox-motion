import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .beam { transform-origin:12px 12px; animation:sweep var(--d) linear infinite both }
  .near { transform-origin:16.8px 7.2px; animation:near var(--beat) }
  .far { transform-origin:6.4px 15.2px; animation:far var(--beat) }
  @keyframes sweep { to { transform:rotate(360deg) } }
  @keyframes near {
    0%,10%,47%,100% { opacity:.45; transform:scale(.8) }
    14% { opacity:1; transform:scale(1.65) }
    20% { opacity:1; transform:scale(1) }
  }
  @keyframes far {
    0%,62%,98%,100% { opacity:.45; transform:scale(.85) }
    67% { opacity:1; transform:scale(1.5) }
    76% { opacity:1; transform:scale(1) }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <circle class="wash" cx="12" cy="12" r="9.5" />
      <circle cx="12" cy="12" r="5" stroke-width="1.2" opacity=".45" />
      <g class="beam">
        <path class="solid" d="M12 12 4.2 6.6A9.5 9.5 0 0 1 12 2.5Z" opacity=".25" />
        <path d="M12 12V2.5" />
      </g>
      <circle class="solid" cx="12" cy="12" r="1.4" />
      <circle class="near solid" cx="16.8" cy="7.2" r="1.45" />
      <circle class="far solid" cx="6.4" cy="15.2" r="1.35" />
    </svg>
  )
}
