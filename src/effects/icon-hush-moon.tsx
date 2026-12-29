import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .moon { transform-origin:11px 12px; animation:cradle var(--beat) }
  .small { transform-origin:14px 10px; animation:drift var(--beat) }
  .large { transform-origin:19px 5px; animation:floatAway var(--beat) }
  @keyframes cradle {
    0%,100% { transform:rotate(-4deg) }
    47% { transform:translateY(.8px) rotate(8deg) }
  }
  @keyframes drift {
    0%,92%,100% { transform:none; opacity:1 }
    42% { transform:translate(3px,-3px) scale(1.23); opacity:0 }
    43%,57% { transform:translate(-2px,2px) scale(.5); opacity:0 }
  }
  @keyframes floatAway {
    0%,83%,100% { transform:none; opacity:1 }
    28% { transform:translate(2px,-3px) scale(1.15); opacity:0 }
    29%,50% { transform:translate(-3px,3px) scale(.65); opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="moon wash" d="M9 3.6a9.2 9.2 0 1 0 11.4 12.2A9.4 9.4 0 0 1 9 3.6Z" />
      <path class="small" d="M12 8.7h3.5l-3.5 3.5h3.5" stroke-width="1.55" />
      <path class="large" d="M16.7 2.5h4.8l-4.8 4.8h4.8" />
    </svg>
  )
}
