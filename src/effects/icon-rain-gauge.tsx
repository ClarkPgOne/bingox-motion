import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .water { transform-origin:12px 20px; animation:collect var(--beat) }
  .dropA { animation:firstDrop var(--beat) }
  .dropB { animation:nextDrop var(--beat) }
  @keyframes collect {
    0%,28%,98%,100% { transform:scaleY(.25) }
    36% { transform:scaleY(.67) }
    41%,57% { transform:scaleY(.59) }
    64% { transform:scaleY(1.04) }
    70%,81% { transform:scaleY(.94) }
  }
  @keyframes firstDrop {
    0%,9%,100% { transform:none; opacity:1 }
    27% { transform:translateY(11.5px); opacity:1 }
    30%,75% { transform:translateY(13px); opacity:0 }
    76% { transform:translateY(-1.5px); opacity:0 }
  }
  @keyframes nextDrop {
    0%,41%,100% { transform:none; opacity:1 }
    55% { transform:translateY(8px); opacity:1 }
    59%,84% { transform:translateY(9px); opacity:0 }
    85% { transform:translateY(-1.3px); opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4.5 9h15M6 9v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V9" />
      <path
        class="solid water"
        d="M6.8 11.5h10.4V19Q17.2 20.2 16 20.2H8Q6.8 20.2 6.8 19Z"
        opacity=".48"
      />
      <path d="M15 12h3m-3 3h3m-3 3h3" stroke-width="1.4" />
      <path class="solid dropA" d="M10 1Q5.8 6.5 10 6.5T10 1" />
      <path class="solid dropB" d="M14.5 2.3Q11 7 14.5 7T14.5 2.3" />
    </svg>
  )
}
