import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .cells { animation:scrollTable var(--beat) }
  .ice { animation:setFreeze var(--beat) }
  @keyframes scrollTable {
    0%,22%,96%,100% { transform:none }
    48%,66% { transform:translateX(-5.8px) }
    86% { transform:translateX(.6px) }
  }
  @keyframes setFreeze {
    0%,6%,100% { opacity:.17 }
    16% { opacity:.57 }
    26%,85% { opacity:.34 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2.6" />
      <path d="M2 9.4h20M2 14.7h20" opacity=".43" stroke-width="1.42" />
      <g class="cells" stroke-width="1.43">
        <path d="M14.5 4.4v15.2M10.7 7h1.4m-1.4 5h1.4m4.9-5h2.5M17 17.3h2.5" />
      </g>
      <path d="M7.8 4H4.5A2.5 2.5 0 0 0 2 6.5v11A2.5 2.5 0 0 0 4.5 20h3.3Z" class="paper" />
      <path
        class="ice solid"
        d="M7.8 4H4.5A2.5 2.5 0 0 0 2 6.5v11A2.5 2.5 0 0 0 4.5 20h3.3Z"
        opacity=".3"
      />
      <path d="M5 10v4" stroke-width="1.9" />
    </svg>
  )
}
