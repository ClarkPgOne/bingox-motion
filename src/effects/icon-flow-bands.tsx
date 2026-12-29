import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .stage .tracer { opacity:.58 }
  .stage .tracer:first-child { stroke-width:4.6 }
  .stage .tracer:nth-child(2) { stroke-width:2.5 }
  .wide { stroke-dasharray:4 25; animation:flowA var(--beat) }
  .thin { stroke-dasharray:2 26; animation:flowB var(--beat) }
  @keyframes flowA {
    0%,12% { stroke-dashoffset:5 }
    60%,100% { stroke-dashoffset:-22 }
  }
  @keyframes flowB {
    0%,29% { stroke-dashoffset:3 }
    82%,100% { stroke-dashoffset:-23 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="tracer" d="M4 11C12 11 11 6 20 6" stroke-width="4.6" />
      <path class="tracer" d="M4 15c8 0 8 3 16 3" stroke-width="2.5" />
      <path class="wide" d="M4 11C12 11 11 6 20 6" stroke-width="3.7" />
      <path class="thin" d="M4 15c8 0 8 3 16 3" stroke-width="1.8" />
      <path d="M3 8v9m18-14v6m0 7v4" stroke-width="2.7" />
    </svg>
  )
}
