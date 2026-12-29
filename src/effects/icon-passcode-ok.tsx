import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .first { transform-origin:7px 12px; animation:first var(--beat) }
  .second { transform-origin:12px 12px; animation:second var(--beat) }
  .third { transform-origin:17px 12px; animation:third var(--beat) }
  .tick { stroke-dasharray:12; animation:verify var(--beat) }
  @keyframes first {
    0%,30%,46%,100% { transform:none }
    12%,17% { transform:scale(0) }
    23% { transform:scale(1.3) }
    57%,90% { transform:translateX(5px) scale(0) }
  }
  @keyframes second {
    0%,38%,47%,100% { transform:none }
    12%,25% { transform:scale(0) }
    31% { transform:scale(1.35) }
    56%,90% { transform:scale(0) }
  }
  @keyframes third {
    0%,45%,47%,100% { transform:none }
    12%,33% { transform:scale(0) }
    40% { transform:scale(1.27) }
    57%,90% { transform:translateX(-5px) scale(0) }
  }
  @keyframes verify {
    0%,55% { stroke-dashoffset:12; opacity:0 }
    59% { opacity:1 }
    75%,85% { stroke-dashoffset:0; opacity:1 }
    92%,100% { stroke-dashoffset:0; opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <rect class="wash" x="2" y="5.5" width="20" height="13" rx="4" />
      <circle class="first solid" cx="7" cy="12" r="1.45" />
      <circle class="second solid" cx="12" cy="12" r="1.45" />
      <circle class="third solid" cx="17" cy="12" r="1.45" />
      <path class="tick" d="m8.4 12.1 2.5 2.6 5-5.4" stroke-width="2.1" />
    </svg>
  )
}
