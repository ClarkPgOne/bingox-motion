import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .finger { animation:contact var(--beat) }
  .timer { animation:charge var(--d) linear infinite both }
  .wake { transform-origin:10px 8.5px; animation:wake var(--beat) }
  @keyframes contact {
    0%,7%,91%,100% { transform:translate(1px,1.8px) }
    20% { transform:translateY(-.65px) }
    26%,70% { transform:none }
  }
  @keyframes charge {
    0%,20%,100% { stroke-dashoffset:37.1; opacity:0 }
    22% { opacity:1 }
    65%,71% { stroke-dashoffset:0; opacity:1 }
    78% { stroke-dashoffset:0; opacity:0 }
  }
  @keyframes wake {
    0%,21%,100% { transform:scale(.83); opacity:.23 }
    30%,66% { transform:scale(1); opacity:.28 }
    70% { opacity:.76 }
    85% { transform:scale(1.34); opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <circle class="wake" cx="10" cy="8.5" r="5.9" opacity=".2" />
      <circle
        class="timer"
        cx="10"
        cy="8.5"
        r="5.9"
        transform="rotate(-90 10 8.5)"
        stroke-dasharray="37.1"
      />
      <path
        class="finger paper"
        d="M8.5 14.9V8a1.5 1.5 0 0 1 3 0v3l5 1.1q2.7.6 2.4 3.6l-.6 3.5q-.4 2.3-2.6 2.3h-4.1q-1.6 0-2.9-1.3l-3.6-3.9c-1.3-1.5.5-3.4 2-2.3Z"
      />
    </svg>
  )
}
