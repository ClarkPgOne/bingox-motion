import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .incoming { animation:arrive var(--beat) }
  .outgoing { animation:connect var(--beat) }
  .hub { transform-origin:12px 12px; animation:platform var(--beat) }
  .passenger { animation:transfer var(--beat) }
  @keyframes arrive {
    0%,10%,100% { stroke-dashoffset:12 }
    38%,81% { stroke-dashoffset:0 }
  }
  @keyframes connect {
    0%,55%,100% { stroke-dashoffset:11 }
    78%,86% { stroke-dashoffset:0 }
  }
  @keyframes platform {
    0%,35%,60%,100% { transform:none }
    44% { transform:scale(1.32) }
    52% { transform:scale(.9) }
  }
  @keyframes transfer {
    0%,10%,100% { transform:none; opacity:1 }
    38%,55% { transform:translate(8px,-8px); opacity:1 }
    78% { transform:translate(17px,-8px); opacity:1 }
    86% { transform:translate(17px,-8px); opacity:0 }
    89% { transform:none; opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="tracer" d="M2 12h20M4 20 20 4" />
      <path class="incoming" d="m4 20 8-8" stroke-dasharray="12" />
      <path class="outgoing" d="M12 12h10" stroke-dasharray="11" />
      <circle cx="12" cy="12" r="3.7" class="hub paper" />
      <circle cx="4" cy="20" r="1.85" class="solid passenger" />
      <circle cx="20" cy="4" r="1.26" class="solid" opacity=".55" />
    </svg>
  )
}
