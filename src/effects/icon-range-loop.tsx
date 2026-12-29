import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .head { animation:loopHead var(--d) linear infinite both }
  .stage>rect { transform-origin:12px 12px; animation:beatRange var(--beat) }
  @keyframes loopHead {
    0%,50%,100% { transform:translateX(0); opacity:1 }
    46%,96% { transform:translateX(7.5px); opacity:1 }
    48%,98% { transform:translateX(7.5px); opacity:0 }
    48.1%,98.1% { transform:none; opacity:0 }
  }
  @keyframes beatRange {
    0%,42%,56%,92%,100% { transform:scaleY(1); opacity:.61 }
    47%,97% { transform:scaleY(1.53); opacity:1 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="tracer" d="M2 12h20" />
      <rect class="wash" x="5" y="8" width="14" height="8" rx="1" stroke="none" />
      <path d="M7.5 5H5v14h2.5M16.5 5H19v14h-2.5" />
      <g class="head">
        <path class="solid" d="M6 8.5h4.5L8.25 12Z" />
        <path d="M8.25 10v6" />
      </g>
    </svg>
  )
}
