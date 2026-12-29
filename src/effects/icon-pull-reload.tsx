import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .list { animation:pullRows var(--beat) }
  .spinner { transform-origin:12px 6.5px; animation:release var(--beat) }
  @keyframes pullRows {
    0%,8%,87%,100% { transform:translateY(-1.5px) }
    31% { transform:translateY(4px) }
    44%,61% { transform:translateY(2.9px) }
    76% { transform:translateY(-2.5px) }
  }
  @keyframes release {
    0%,8% { transform:translateY(-2px) scale(.48) rotate(-120deg); opacity:.5 }
    31% { transform:rotate(0deg); opacity:1 }
    65% { transform:rotate(360deg); opacity:1 }
    84%,100% { transform:translateY(-2px) scale(.48) rotate(600deg); opacity:.5 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="spinner">
        <path d="M16.5 6.5a4.5 4.5 0 1 1-1.1-2.95L16.5 5" />
        <path d="M16.5 2v3.4h-3.4" />
      </g>
      <g class="list">
        <circle class="solid" cx="4" cy="11.5" r="1.3" />
        <path d="M8 11.5h12" />
        <circle class="solid" cx="4" cy="17" r="1.3" />
        <path d="M8 17h9" />
      </g>
    </svg>
  )
}
