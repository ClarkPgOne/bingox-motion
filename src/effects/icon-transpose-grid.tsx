import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .a,.c { --x:-6.7px; --y:6.7px }
  .b { --x:-13.4px; --y:13.4px }
  .d,.f { --x:6.7px; --y:-6.7px }
  .e { --x:13.4px; --y:-13.4px }
  .swap { transform-box:fill-box; transform-origin:center; animation:transpose var(--beat) }
  .a,.d { animation-delay:calc(-.16 * var(--d)) }
  .b,.e { animation-delay:calc(-.08 * var(--d)) }
  @keyframes transpose {
    0%,18%,98%,100% { transform:none }
    28%,88% { transform:translate(calc(.15 * var(--x)),calc(.15 * var(--y))) scale(0) }
    28.1%,87.9% { transform:translate(calc(.85 * var(--x)),calc(.85 * var(--y))) scale(0) }
    38%,78% { transform:translate(var(--x),var(--y)) }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="solid">
        <rect x="3" y="3" width="4.6" height="4.6" rx="1" />
        <rect class="swap a" x="9.7" y="3" width="4.6" height="4.6" rx="1" />
        <rect class="swap b" x="16.4" y="3" width="4.6" height="4.6" rx="1" />
        <rect class="swap c" x="16.4" y="9.7" width="4.6" height="4.6" rx="1" opacity=".53" />
      </g>
      <g stroke-width="1.24" opacity=".58">
        <rect class="swap d" x="3.5" y="10.2" width="3.6" height="3.6" rx=".7" />
        <rect class="swap e" x="3.5" y="16.9" width="3.6" height="3.6" rx=".7" />
        <rect class="swap f" x="10.2" y="16.9" width="3.6" height="3.6" rx=".7" />
        <rect class="wash" x="10.2" y="10.2" width="3.6" height="3.6" rx=".7" />
        <rect class="wash" x="16.9" y="16.9" width="3.6" height="3.6" rx=".7" />
      </g>
    </svg>
  )
}
