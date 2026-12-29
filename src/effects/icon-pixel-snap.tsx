import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .pixel { transform-origin:12px 12px; animation:snapPixel var(--beat) }
  .xguide { stroke-dasharray:18; animation:guideX var(--beat) }
  .yguide { stroke-dasharray:18; animation:guideY var(--beat) }
  @keyframes snapPixel {
    0%,10%,100% { transform:translate(-4px,4px) rotate(14deg) }
    29% { transform:translate(-2px,.8px) rotate(6deg) }
    39% { transform:translate(-1.4px,0) }
    53% { transform:scale(1.18) }
    61%,78% { transform:none }
  }
  @keyframes guideX {
    0%,26%,86%,100% { stroke-dashoffset:18; opacity:0 }
    39%,65% { stroke-dashoffset:0; opacity:.92 }
  }
  @keyframes guideY {
    0%,39%,88%,100% { stroke-dashoffset:-18; opacity:0 }
    54%,69% { stroke-dashoffset:0; opacity:.92 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 3h18v18H3Z" opacity=".27" stroke-width="1.4" />
      <path d="M3 9h18m-18 6h18M9 3v18m6-18v18" opacity=".31" stroke-width="1.3" />
      <path class="xguide" d="M3 15h18" stroke-width="1.4" />
      <path class="yguide" d="M15 3v18" stroke-width="1.4" />
      <rect class="solid pixel" x="9" y="9" width="6" height="6" rx=".8" />
    </svg>
  )
}
