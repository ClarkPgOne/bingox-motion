import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .wing { stroke-dasharray:30; animation:reflectStroke var(--beat) }
  .tips { transform-origin:12px 15px; animation:joinTips var(--beat) }
  @keyframes reflectStroke {
    0%,91%,100% { stroke-dashoffset:0 }
    21% { stroke-dashoffset:21 }
    35% { stroke-dashoffset:18 }
    59%,73% { stroke-dashoffset:0 }
  }
  @keyframes joinTips {
    0%,100% { opacity:1 }
    10%,48%,85% { transform:scale(.3); opacity:0 }
    61% { transform:scale(1.29); opacity:1 }
    68%,76% { transform:none; opacity:1 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="tracer" d="M12 2v20" stroke-dasharray="2 3" stroke-width="1.35" />
      <path class="wing" d="M10 10C5 1 1 3 3 9q.7 2.4 3.5 3.3C1 16 6 22 10 15" />
      <path class="wing" d="M14 10C19 1 23 3 21 9q-.7 2.4-3.5 3.3C23 16 18 22 14 15" />
      <g class="tips">
        <circle class="solid" cx="10" cy="15" r="1.4" />
        <circle class="solid" cx="14" cy="15" r="1.4" />
      </g>
    </svg>
  )
}
