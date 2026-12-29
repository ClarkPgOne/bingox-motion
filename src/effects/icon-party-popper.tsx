// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .gesture { transform-origin: 12px 12px; animation: gesture var(--beat); }
  @keyframes gesture {
    14% { transform: scale(.8) rotate(-7deg); }
    28% { transform: scale(1.1) rotate(4deg); }
    54% { transform: none; }
  }
  .echo { transform-origin: 12px 12px; animation: echo var(--beat); }
  @keyframes echo {
    0%, 16% {opacity:0;transform:scale(.38) }
    31% {opacity:.74 }
    67%, 100% {opacity:0;transform:scale(1.38) }
  }
  .part1 { transform-origin: 7.35px 16.65px; animation: part1 var(--beat); }
  @keyframes part1 {
    14% { transform: none; }
    35% { transform: translateX(-1.51px) translateY(1.51px); }
    45% { transform: translateX(-1.51px) translateY(1.51px); }
    80% { transform: none; }
  }
  .part2 { transform-origin: 4.01px 3px; animation: part2 var(--beat); }
  @keyframes part2 {
    9% { transform: none; }
    30% { transform: translateX(-2.6px) translateY(-2.93px); }
    40% { transform: translateX(-2.6px) translateY(-2.93px); }
    75% { transform: none; }
  }
  .part3 { transform-origin: 22.01px 8px; animation: part3 var(--beat); }
  @keyframes part3 {
    19% { transform: none; }
    40% { transform: translateX(3.26px) translateY(-1.3px); }
    50% { transform: translateX(3.26px) translateY(-1.3px); }
    85% { transform: none; }
  }
  .part4 { transform-origin: 15.01px 2px; animation: part4 var(--beat); }
  @keyframes part4 {
    14% { transform: none; }
    35% { transform: translateX(0.98px) translateY(-3.26px); }
    45% { transform: translateX(0.98px) translateY(-3.26px); }
    80% { transform: none; }
  }
  .part5 { transform-origin: 22.01px 20px; animation: part5 var(--beat); }
  @keyframes part5 {
    22% { transform: none; }
    43% { transform: translateX(3.26px) translateY(2.6px); }
    53% { transform: translateX(3.26px) translateY(2.6px); }
    88% { transform: none; }
  }
  .part6 { transform-origin: 18px 6px; animation: part6 var(--beat); }
  @keyframes part6 {
    16% { transform: none; }
    37% { transform: translateX(1.95px) translateY(-1.95px); }
    47% { transform: translateX(1.95px) translateY(-1.95px); }
    82% { transform: none; }
  }
  .part7 { transform-origin: 19.5px 13.78px; animation: part7 var(--beat); }
  @keyframes part7 {
    19% { transform: none; }
    40% { transform: translateX(2.44px) translateY(0.58px); }
    50% { transform: translateX(2.44px) translateY(0.58px); }
    85% { transform: none; }
  }
  .part8 { transform-origin: 10.22px 4.5px; animation: part8 var(--beat); }
  @keyframes part8 {
    12% { transform: none; }
    33% { transform: translateX(-0.58px) translateY(-2.44px); }
    43% { transform: translateX(-0.58px) translateY(-2.44px); }
    78% { transform: none; }
  }
  .part9 { transform-origin: 9.5px 14.5px; animation: part9 var(--beat); }
  @keyframes part9 {
    15% { transform: none; }
    36% { transform: translateX(-0.82px) translateY(0.82px); }
    46% { transform: translateX(-0.82px) translateY(0.82px); }
    81% { transform: none; }
  }
  .trace-party-popper { stroke-dasharray: 6.47 25.12; animation: trace-party-popper var(--beat); }
  @keyframes trace-party-popper {
    0%, 11% {stroke-dashoffset:7.47;opacity:0 }
    17% {opacity:.9 }
    51% {stroke-dashoffset:-23.12;opacity:.65 }
    57%,100% {stroke-dashoffset:-25.12;opacity:0 }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <g class="gesture">
        <path class="part1" d="M5.8 11.3 2 22l10.7-3.79" />
        <path class="part2" d="M4 3h.01" />
        <path class="part3" d="M22 8h.01" />
        <path class="part4" d="M15 2h.01" />
        <path class="part5" d="M22 20h.01" />
        <path
          class="part6"
          d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10"
        />
        <path class="part7" d="m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17" />
        <path class="part8" d="m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7" />
        <g class="part9">
          <path
            class="wash"
            d="M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z"
          />
          <path
            class="trace-party-popper tracer"
            d="M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z"
          />
        </g>
      </g>
      <path class="echo" d="M12 0v3m12 9h-3m-9 12v-3m-12-9h3M4 4l2 2m14-2-2 2M4 20l2-2m14 2-2-2" />
    </svg>
  )
}
