import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .pass { transform-origin:6px 15px; animation:tapCard var(--beat) }
  .a { animation:firstWave var(--beat) }
  .b { animation:nextWave var(--beat) }
  .led { transform-origin:20px 7px; animation:read var(--beat) }
  @keyframes tapCard {
    0%,92%,100% { transform:rotate(-12deg) }
    13% { transform:translate(-1px,1px) rotate(-16deg) }
    35%,63% { transform:translate(1px,-1px) rotate(2deg) }
  }
  @keyframes firstWave { 0%,100% { opacity:.8 } 14%,29%,72%,80% { opacity:.1 } 40%,55% { opacity:1 } }
  @keyframes nextWave { 0%,100% { opacity:.55 } 18%,40%,77%,83% { opacity:.1 } 53%,64% { opacity:1 } }
  @keyframes read {
    0%,53%,93%,100% { opacity:.24; transform:none }
    61% { opacity:1; transform:scale(1.55) }
    70%,80% { opacity:1; transform:none }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="pass">
        <rect class="wash" x="2" y="6" width="8" height="13" rx="2" />
        <path d="M4.7 9h2.6" />
      </g>
      <path class="a" d="M13 10q1.25 2 0 4" />
      <path class="b" d="M15.5 8q2.6 4 0 8" />
      <rect x="18" y="3" width="4" height="18" rx="2" />
      <circle class="led solid" cx="20" cy="7" r="1.1" />
    </svg>
  )
}
