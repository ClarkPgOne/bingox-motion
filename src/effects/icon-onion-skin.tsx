import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .pose { animation:frames var(--d) steps(1,end) infinite both }
  .ghosts { animation:exposure var(--beat) }
  @keyframes frames {
    0%,87%,100% { transform:none }
    16%,79% { transform:translate(4px,-8.2px) }
    30%,71% { transform:translate(8px,-11px) }
    46%,64% { transform:translate(12px,-8.2px) }
    56% { transform:translateX(16px) }
  }
  @keyframes exposure {
    0%,12%,95%,100% { opacity:.23 }
    27%,51% { opacity:.56 }
    62%,80% { opacity:.31 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2 20h20" opacity=".58" />
      <path class="tracer" d="M4 16Q12 -6 20 16" stroke-width="1.2" stroke-dasharray="1 3" />
      <g class="ghosts" opacity=".38">
        <circle cx="4" cy="16" r="2.5" />
        <circle cx="8" cy="7.8" r="2.5" />
        <circle cx="12" cy="5" r="2.5" />
        <circle cx="16" cy="7.8" r="2.5" />
        <circle cx="20" cy="16" r="2.5" />
      </g>
      <circle class="solid pose" cx="4" cy="16" r="3.35" />
    </svg>
  )
}
