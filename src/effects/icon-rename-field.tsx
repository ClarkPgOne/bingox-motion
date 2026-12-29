import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .highlight { transform-origin:5px 12px; animation:selectName var(--beat) }
  .name { transform-origin:6.5px 12px; animation:typeName var(--beat) }
  .caret { animation:moveCaret var(--beat) }
  @keyframes selectName {
    0%,10%,34%,100% { transform:scaleX(0); opacity:0 }
    20%,31% { transform:scaleX(1); opacity:.3 }
  }
  @keyframes typeName {
    0%,31%,72%,100% { transform:none; opacity:1 }
    34%,41% { transform:scaleX(.01); opacity:0 }
    48%,51% { transform:scaleX(.29); opacity:1 }
    58%,64% { transform:scaleX(.62) }
  }
  @keyframes moveCaret {
    0%,6%,31%,72%,89%,100% { transform:none; opacity:1 }
    10%,23%,77%,84% { opacity:0 }
    34%,41% { transform:translateX(-11px); opacity:1 }
    48%,51% { transform:translateX(-6px) }
    58%,64% { transform:translateX(-3.2px) }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="5" width="20" height="14" rx="3.25" />
      <rect class="highlight solid" x="5" y="8" width="12" height="8" rx="1" />
      <path class="name" d="M6.5 12H15" stroke-width="2.4" />
      <path class="caret" d="M17.5 8.7v6.6M16.5 8.7h2m-2 6.6h2" stroke-width="1.35" />
    </svg>
  )
}
