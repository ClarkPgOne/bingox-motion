import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .hub { transform-origin:12px 16.5px; animation:toggle var(--beat) }
  .west,.north,.east { transform-origin:12px 16.5px; animation:fan var(--beat) }
  .west { animation-name:leftWing }
  .east { animation-name:rightWing }
  @keyframes toggle {
    0%,12%,96%,100% { transform:rotate(0) }
    34% { transform:rotate(54deg) }
    43%,69% { transform:rotate(45deg) }
  }
  @keyframes leftWing {
    0%,12%,97%,100% { transform:rotate(40deg) scale(.1); opacity:0 }
    31% { transform:rotate(-6deg) scale(1.09); opacity:1 }
    40%,78% { transform:none; opacity:1 }
  }
  @keyframes fan {
    0%,19%,90%,100% { transform:scale(.1); opacity:0 }
    36% { transform:scale(1.1); opacity:1 }
    45%,72% { transform:scale(1); opacity:1 }
  }
  @keyframes rightWing {
    0%,26%,84%,100% { transform:rotate(-42deg) scale(.1); opacity:0 }
    43% { transform:rotate(7deg) scale(1.09); opacity:1 }
    51%,65% { transform:none; opacity:1 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="hub">
        <circle cx="12" cy="16.5" r="4.9" class="solid" />
        <path d="M9.8 16.5h4.4M12 14.3v4.4" stroke="var(--paper)" stroke-width="1.65" />
      </g>
      <circle class="wash west" cx="4" cy="8.5" r="2.3" />
      <rect class="wash north" x="9.7" y="2" width="4.6" height="4.6" rx="1.2" />
      <path class="wash east" d="m19.7 5.9 2.5 4.4h-5Z" />
    </svg>
  )
}
