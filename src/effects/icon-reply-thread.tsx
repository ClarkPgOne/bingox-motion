import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .trunk { animation:thread var(--beat) }
  .reply1,.reply2 { transform-origin:13px 15px; stroke-width:2.6 }
  .reply1 { animation:answer var(--beat) }
  .reply2 { animation:followup var(--beat) }
  @keyframes thread {
    0%,8%,100% { stroke-dashoffset:16; opacity:.14 }
    39%,84% { stroke-dashoffset:0; opacity:1 }
  }
  @keyframes answer {
    0%,26%,96%,100% { transform:scaleX(.25); opacity:0 }
    43%,81% { transform:none; opacity:1 }
  }
  @keyframes followup {
    0%,44%,91%,100% { transform:translateY(-3px) scaleX(.1); opacity:0 }
    57% { transform:translateY(.4px) scaleX(1.15); opacity:1 }
    64%,75% { transform:none; opacity:1 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="wash" d="M3 4.4Q3 3 4.4 3h14.2Q20 3 20 4.4v3.2Q20 9 18.6 9H9l-3 2V9H4.4Q3 9 3 7.6Z" />
      <path class="trunk" d="M6 13v4q0 3 3 3h1M6 14h4" stroke-dasharray="16" />
      <path class="reply1" d="M13 14h8" />
      <path class="reply2" d="M13 20h5" />
    </svg>
  )
}
