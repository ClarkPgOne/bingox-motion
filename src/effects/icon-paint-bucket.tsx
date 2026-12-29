// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 11px 16px; animation: gesture var(--beat); }
  @keyframes gesture {
    12% { transform: rotate(-8deg); }
    38% { transform: rotate(32deg); }
    60% { transform: rotate(28deg); }
    82% { transform: rotate(-4deg); }
    93% { transform: none; }
  }
  .part3 { transform-origin: 20px 19.25px; animation: part3 var(--beat); }
  @keyframes part3 {
    0%,22%,92%,100% {opacity:1;transform:none }
    49% {transform:translate(-2px,4px);opacity:0 }
    50% {transform:translateY(-2px) scale(.35);opacity:0 }
  }
  .trace-paint-bucket { stroke-dasharray: 10 50.43; animation: trace-paint-bucket var(--beat); }
  @keyframes trace-paint-bucket {
    0%, 12% {stroke-dashoffset:11;opacity:0 }
    18% {opacity:.9 }
    72% {stroke-dashoffset:-48.43;opacity:.65 }
    78%,100% {stroke-dashoffset:-50.43;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path d="M11 7 6 2" />
        <path d="M18.992 12H2.041" />
        <path
          class="part3"
          d="M21.145 18.38A3.34 3.34 0 0 1 20 16.5a3.3 3.3 0 0 1-1.145 1.88c-.575.46-.855 1.02-.855 1.595A2 2 0 0 0 20 22a2 2 0 0 0 2-2.025c0-.58-.285-1.13-.855-1.595"
        />
        <path d="m8.5 4.5 2.148-2.148a1.205 1.205 0 0 1 1.704 0l7.296 7.296a1.205 1.205 0 0 1 0 1.704l-7.592 7.592a3.615 3.615 0 0 1-5.112 0l-3.888-3.888a3.615 3.615 0 0 1 0-5.112L5.67 7.33" />
        <path
          class="trace-paint-bucket tracer"
          d="m8.5 4.5 2.148-2.148a1.205 1.205 0 0 1 1.704 0l7.296 7.296a1.205 1.205 0 0 1 0 1.704l-7.592 7.592a3.615 3.615 0 0 1-5.112 0l-3.888-3.888a3.615 3.615 0 0 1 0-5.112L5.67 7.33"
        />
      </g>
    </svg>
  )
}
