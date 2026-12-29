import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gate { transform-origin:12px 19.5px; animation:barrier var(--beat) }
  .trail { animation:detour var(--beat) }
  .tip { transform-origin:2px 16px; animation:followRoad var(--beat) }
  @keyframes barrier {
    0%,100% { transform:scaleY(.55) }
    14%,73% { transform:scaleY(1) }
  }
  @keyframes detour {
    0%,10%,100% { stroke-dashoffset:32 }
    26% { stroke-dashoffset:25 }
    43% { stroke-dashoffset:16 }
    60% { stroke-dashoffset:8 }
    76%,89% { stroke-dashoffset:0 }
  }
  @keyframes followRoad {
    0%,10%,100% { transform:translateX(1.4px); opacity:1 }
    26% { transform:translate(4.7px,-5px) rotate(-68deg) }
    43% { transform:translate(10px,-10px) }
    60% { transform:translate(15.3px,-5px) rotate(68deg) }
    76%,88% { transform:translateX(20px); opacity:1 }
    94% { transform:translateX(20px); opacity:0 }
    95% { transform:translateX(1.4px); opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="tracer" d="M2 16h1.5c3.6 0 2-10 8.5-10s4.9 10 8.5 10H22" />
      <rect class="wash gate" x="9.5" y="13" width="5" height="6.5" rx="1.3" />
      <path class="trail" d="M2 16h1.5c3.6 0 2-10 8.5-10s4.9 10 8.5 10H22" stroke-dasharray="32" />
      <path class="tip" d="m-.5 13.6 2.5 2.4-2.5 2.4" />
    </svg>
  )
}
