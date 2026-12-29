import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .outgoing,.incoming { transform-origin:12px 19px }
  .outgoing { animation:fadeTrack var(--beat) }
  .incoming { animation:raiseTrack var(--beat) }
  .level { animation:fader var(--d) linear infinite both }
  @keyframes fadeTrack {
    0%,9%,92%,100% { transform:scaleY(1) }
    34% { transform:scaleY(.6) }
    61%,77% { transform:scaleY(.15) }
  }
  @keyframes raiseTrack {
    0%,9%,92%,100% { transform:scaleY(.15) }
    34% { transform:scaleY(.6) }
    61%,77% { transform:scaleY(1) }
  }
  @keyframes fader {
    0%,9%,92%,100% { transform:none }
    20% { transform:translate(3px,2.35px) }
    34% { transform:translate(5.5px,7px) }
    49% { transform:translate(8px,11.65px) }
    61%,77% { transform:translate(11px,14px) }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.5 5C12 5 12 19 17.5 19" />
      <path d="M6.5 19C12 19 12 5 17.5 5" stroke-dasharray="2 3" opacity=".64" />
      <path class="outgoing" d="M3 19V5" stroke-width="3.2" />
      <path class="incoming" d="M21 19V5" stroke-width="3.2" />
      <circle class="level paper" cx="6.5" cy="5" r="1.7" />
    </svg>
  )
}
