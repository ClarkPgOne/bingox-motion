// SVG geometry adapted from Lucide (ISC / MIT). See public/lucide-LICENSE.txt.
import { iconBase } from '../motion/icon'

export const css =
  iconBase +
  /* css */ `
  .grip { transform-origin: 7px 7px; animation: grip var(--beat); }
  @keyframes grip {
    8% { transform: none; }
    33% { transform: rotate(24deg); }
    46% { transform: rotate(20deg); }
    62% { transform: rotate(-6deg); }
    84% { transform: none; }
  }
  .part { animation: part var(--beat); }
  @keyframes part {
    0%,26%,78%,100% {opacity:0 }
    38% {opacity:1;transform:translate(-.8px,3px) }
    48% {opacity:1;transform:translateY(2px) }
    66% {transform:translate(1px,-3px);opacity:1 }
  }
  .part1 { transform-origin: 9.75px 14.66px; animation: part1 var(--beat); }
  @keyframes part1 {
    15% { transform: none; }
    36% { transform: rotate(-16deg); }
    44% { transform: rotate(-16deg); }
    80% { transform: none; }
  }
  .trace-robot-arm { stroke-dasharray: 4.2 16.99; animation: trace-robot-arm var(--beat); }
  @keyframes trace-robot-arm {
    0%, 13% {stroke-dashoffset:5.2;opacity:0 }
    19% {opacity:.9 }
    46% {stroke-dashoffset:-14.99;opacity:.65 }
    52%,100% {stroke-dashoffset:-16.99;opacity:0 }
  }
  .part4 { transform-origin: 8.49px 21px; animation: part4 var(--beat); }
  @keyframes part4 {
    16% { transform: none; }
    37% { transform: rotate(-16deg); }
    45% { transform: rotate(-16deg); }
    81% { transform: none; }
  }
  .part5 { transform-origin: 5px 14.87px; animation: part5 var(--beat); }
  @keyframes part5 {
    12% { transform: none; }
    33% { transform: rotate(-16deg); }
    41% { transform: rotate(-16deg); }
    77% { transform: none; }
  }
  .part6 { transform-origin: 6px 7px; animation: part6 var(--beat); }
  @keyframes part6 {
    11% { transform: none; }
    32% { transform: rotate(-16deg); }
    40% { transform: rotate(-16deg); }
    76% { transform: none; }
  }
`

export function Scene() {
  return (
    <svg class="stage" viewBox="0 0 24 24" aria-hidden="true">
      <path class="part1" d="M12 21 7.5 8.322" />
      <path class="grip" d="m14 7 1.75-3.767a.5.5 0 0 1 .662-.172L20 5.005" />
      <g class="grip">
        <path d="m20 8.998-3.588 1.944a.5.5 0 0 1-.662-.172L14 7H8" />
        <path class="trace-robot-arm tracer" d="m20 8.998-3.588 1.944a.5.5 0 0 1-.662-.172L14 7H8" />
      </g>
      <path class="part4" d="M3.486 21h10" />
      <path class="part5" d="M5 21V8.732" />
      <circle class="part6" cx="6" cy="7" r="2" />
      <circle class="part solid" cx="20" cy="9" r="1.7" />
    </svg>
  )
}
