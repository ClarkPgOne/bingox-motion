import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .top,.mid,.end { fill:currentColor; stroke-width:1.35; transform-origin:12px 9px }
  .top { animation:visits var(--beat) }
  .mid { animation:leads var(--beat) }
  .end { animation:orders var(--beat) }
  .drop { transform-origin:12px 18.5px; animation:convert var(--beat) }
  @keyframes visits {
    0%,84%,100% { fill-opacity:.12 }
    14%,52% { fill-opacity:.82 }
  }
  @keyframes leads {
    0%,17%,86%,100% { fill-opacity:.12; transform:none }
    28% { fill-opacity:.9; transform:scaleX(1.18) }
    39%,59% { fill-opacity:.65; transform:none }
  }
  @keyframes orders {
    0%,38%,82%,100% { fill-opacity:.12 }
    46%,66% { fill-opacity:1 }
  }
  @keyframes convert {
    0%,47%,100% { opacity:0; transform:scale(.3) }
    57% { opacity:1; transform:scale(1) }
    74% { opacity:1; transform:translateY(3.2px) }
    82% { opacity:0; transform:translateY(4.1px) scale(.5) }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="top" d="M2 3.5h20l-3 4.3H5Z" />
      <path class="mid" d="M6.7 10.5h10.6L15 14H9Z" />
      <path class="end" d="M10.5 16.5h3l-1.5 2Z" />
      <circle class="solid drop" cx="12" cy="18.5" r="1.5" />
    </svg>
  )
}
