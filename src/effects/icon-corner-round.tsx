import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .shape { animation:roundBox var(--beat) }
  .handle { animation:dragRadius var(--beat) }
  @keyframes roundBox {
    0%,12%,93%,100% { rx:1px; ry:1px }
    47%,59% { rx:8.7px; ry:8.7px }
    75% { rx:5px; ry:5px }
  }
  @keyframes dragRadius {
    0%,12%,93%,100% { transform:translate(0,0) }
    47%,59% { transform:translate(5.5px,5.5px) }
    75% { transform:translate(3px,3px) }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <rect class="wash shape" x="3" y="3" width="18" height="18" rx="3" />
      <path class="tracer" d="m6 6 6 6" stroke-width="1.4" stroke-dasharray="1 2" />
      <circle cx="6.5" cy="6.5" r="1.7" class="paper handle" />
    </svg>
  )
}
