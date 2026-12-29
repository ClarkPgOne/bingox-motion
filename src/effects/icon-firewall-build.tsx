import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .upper { animation:upper var(--beat) }
  .lower { animation:lower var(--beat) }
  .flame { transform-origin:12px 12px; animation:ignite var(--beat) }
  @keyframes upper {
    7%,51%,100% { transform:none }
    21%,30% { transform:translate(2.3px,-1.7px) }
    44% { transform:translateX(-.55px) }
  }
  @keyframes lower {
    5%,44%,100% { transform:none }
    18%,27% { transform:translate(-2.2px,1px) }
    38% { transform:translateX(.45px) }
  }
  @keyframes ignite {
    4%,89% { transform:none }
    28% { transform:scale(.84,.55) skewX(-12deg) }
    53% { transform:scale(.91,1.18) skewX(8deg) }
    68% { transform:scale(1.1,.94) skewX(-6deg) }
    79% { transform:scale(.96,1.05) skewX(3deg) }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="flame wash" d="M8 12C5 8 10 7 10 2q4.7 2 4.6 6 1.3-.9 1.6-2.6Q20 9 16 12" />
      <g class="upper">
        <rect x="3" y="12" width="18" height="4.5" rx="1" />
        <path d="M8 12v4.5m8-4.5v4.5" />
      </g>
      <g class="lower">
        <rect class="wash" x="3" y="16.5" width="18" height="4.5" rx="1" />
        <path d="M12 16.5V21" />
      </g>
    </svg>
  )
}
