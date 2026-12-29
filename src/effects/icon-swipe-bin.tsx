import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .row { transform-origin:2px 12px; animation:discard var(--beat) }
  .bin { transform-origin:17px 19px; animation:reveal var(--beat) }
  .lid { transform-origin:21px 8px; animation:lift var(--beat) }
  @keyframes discard {
    0%,9%,100% { transform:none; opacity:1 }
    30%,42% { transform:scaleX(.49) }
    54% { transform:translate(11px,-7px) rotate(-20deg) scale(.24,.21); opacity:1 }
    67%,82% { transform:translate(14.4px,2px) scale(.08); opacity:0 }
    84% { transform:translateX(-2px) scaleX(.65); opacity:0 }
  }
  @keyframes reveal {
    0%,10%,96%,100% { transform:scaleX(.4); opacity:0 }
    31%,61%,77% { transform:none; opacity:1 }
    68% { transform:scale(1.11,.85) }
  }
  @keyframes lift {
    0%,32%,77%,100% { transform:none }
    46%,62% { transform:rotate(80deg) }
    71% { transform:rotate(-6deg) }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="bin">
        <path class="wash" d="m14 10 .8 9h5.6l.7-9Z" />
        <path class="lid" d="M13 8h9m-6 0V6h3v2" />
      </g>
      <g class="row">
        <rect class="paper" x="2" y="6" width="19.5" height="12" rx="2.7" />
        <path d="M6 10.5h10M6 14h7" />
      </g>
    </svg>
  )
}
