import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .limits,.box { transform-origin:12px 12px }
  .limits { animation:spread var(--beat) }
  .box { animation:range var(--beat) }
  .median { animation:median var(--beat) }
  @keyframes spread {
    0%,100% { transform:scaleY(.68) }
    24%,78% { transform:scaleY(1) }
  }
  @keyframes range {
    0%,22%,96%,100% { transform:scaleY(.57) }
    42% { transform:scaleY(1.17) }
    49%,73% { transform:none }
  }
  @keyframes median {
    0%,30%,96%,100% { transform:translateY(.5px) }
    41% { transform:translateY(2.3px) }
    62%,72% { transform:translateY(-2px) }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="limits" d="M12 2.5v19m-4-19h8m-8 19h8" />
      <rect class="paper box" x="5" y="6.5" width="14" height="11" rx="1.9" />
      <rect class="solid box" x="5" y="6.5" width="14" height="11" rx="1.9" opacity=".18" />
      <path class="median" d="M5.5 12h13" stroke-width="2.25" />
    </svg>
  )
}
