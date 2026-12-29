import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .a { animation:firstSpeaker var(--beat) }
  .b { animation:secondSpeaker var(--beat) }
  .speak { transform-origin:12px 9.5px; animation:talk var(--beat) }
  @keyframes firstSpeaker {
    0%,43%,100% { opacity:1 }
    51%,92% { opacity:.36 }
  }
  @keyframes secondSpeaker {
    0%,43%,100% { opacity:.36 }
    51%,92% { opacity:1 }
  }
  @keyframes talk {
    0%,22%,44% { transform:translateX(-1px) scale(.55,.61); opacity:0 }
    10%,32% { transform:translateX(.2px) scale(1); opacity:1 }
    48%,70%,92%,100% { transform:translateX(1px) scale(-.55,.61); opacity:0 }
    59%,81% { transform:translateX(-.2px) scale(-1,1); opacity:1 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="a">
        <circle cx="5.5" cy="9" r="3" class="wash" />
        <path d="M1.5 18.5q0-5 4-5t4 5Z" />
      </g>
      <g class="b">
        <circle cx="18.5" cy="9" r="3" class="wash" />
        <path d="M14.5 18.5q0-5 4-5t4 5Z" />
      </g>
      <path class="speak" d="M10.8 7q1.6 2.5 0 5m2.6-6q2.1 3.5 0 7" stroke-width="1.48" />
    </svg>
  )
}
