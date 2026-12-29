import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .pc { animation:stepToLine var(--beat) }
  .break { transform-origin:18.2px 12px; animation:debugPause var(--beat) }
  @keyframes stepToLine {
    0%,13%,100% { transform:none; opacity:1 }
    22%,56% { transform:translateY(4.5px); opacity:1 }
    67%,82% { transform:translateY(9px); opacity:1 }
    88% { transform:translateY(9px); opacity:0 }
    90% { transform:none; opacity:0 }
  }
  @keyframes debugPause {
    0%,20%,64%,100% { transform:scale(.82); opacity:.48 }
    30%,50% { transform:scale(1.51); opacity:1 }
    40% { transform:scale(1.07) }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <rect class="wash" x="2" y="3" width="20" height="18" rx="3" />
      <path d="M10 7.5h8M10 12h5m-5 4.5h7" />
      <path class="pc solid" d="M4.5 5.4 8 7.5l-3.5 2.1Z" />
      <circle class="break solid" cx="18.2" cy="12" r="1.17" />
    </svg>
  )
}
