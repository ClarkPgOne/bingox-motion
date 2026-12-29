import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .retry { transform-origin:18.5px 16.5px; animation:retry var(--beat) }
  .outer { animation:outer var(--beat) }
  .middle { animation:middle var(--beat) }
  .inner { animation:inner var(--beat) }
  @keyframes retry {
    9% { transform:rotate(-18deg) }
    65% { transform:rotate(375deg) scale(1.12) }
    76%,100% { transform:rotate(360deg) }
  }
  @keyframes outer { 8%,56% { opacity:.18 } 70% { opacity:1 } }
  @keyframes middle { 14%,43% { opacity:.23 } 57% { opacity:1 } }
  @keyframes inner { 20%,30% { opacity:.28 } 44% { opacity:1 } }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="outer" d="M2 8.1a16 16 0 0 1 20 0" />
      <path class="middle" d="M5 11.5a11 11 0 0 1 13-1" />
      <path class="inner" d="M8 15a6.3 6.3 0 0 1 4.8-1.4" />
      <circle class="solid" cx="11.2" cy="18.4" r="1.4" />
      <path class="retry" d="M22 16a3.5 3.5 0 1 0-.9 2.8M22 13v3h-3" />
    </svg>
  )
}
