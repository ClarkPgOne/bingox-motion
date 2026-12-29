import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .return { stroke-dasharray:26; animation:returnToCard var(--beat) }
  .cash { transform-origin:19px 5px; animation:refund var(--beat) }
  .balance { transform-origin:5.7px 17px; animation:credit var(--beat) }
  @keyframes returnToCard {
    0%,9%,100% { stroke-dashoffset:26; opacity:.24 }
    30%,63% { stroke-dashoffset:0; opacity:1 }
    80% { stroke-dashoffset:0; opacity:0 }
  }
  @keyframes refund {
    0%,12%,100% { transform:none; opacity:1 }
    33% { transform:translate(-5px,-1px) scaleX(.55); opacity:1 }
    49% { transform:translate(-10px,3px); opacity:1 }
    61%,76% { transform:translate(-10px,10px) scale(.35); opacity:0 }
    78% { transform:scale(.45); opacity:0 }
  }
  @keyframes credit {
    0%,52%,100% { transform:scaleX(.4) }
    65% { transform:scaleX(1.18) }
    71%,85% { transform:none }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <rect class="wash" x="2" y="9" width="18.5" height="12" rx="2.6" />
      <path d="M2.5 13h17.3" />
      <path class="balance" d="M5.7 17H14" />
      <path class="return" d="M21 7q-1-4-6-4H7m3-2L7 3l3 3" />
      <circle class="cash paper" cx="19" cy="5" r="2.8" />
    </svg>
  )
}
