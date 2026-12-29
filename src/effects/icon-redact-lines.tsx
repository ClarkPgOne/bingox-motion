import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .first,.last { transform-origin:6.5px 12px }
  .first { animation:blackout var(--beat) }
  .last { animation:obscure var(--beat) }
  @keyframes blackout {
    0%,12%,96%,100% { transform:scaleX(0) }
    34%,84% { transform:scaleX(1) }
  }
  @keyframes obscure {
    0%,36%,85%,100% { transform:scaleX(0) }
    52% { transform:scaleX(1.13) }
    57%,74% { transform:none }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="2" width="16" height="20" rx="2.8" />
      <path d="M8 6.5h5m-5 4h8m-8 3.7h8M8 18h5" stroke-width="1.42" />
      <rect class="solid first" x="6.5" y="8.65" width="11" height="3.6" rx=".76" />
      <rect class="solid last" x="6.5" y="16.15" width="8" height="3.5" rx=".76" />
    </svg>
  )
}
