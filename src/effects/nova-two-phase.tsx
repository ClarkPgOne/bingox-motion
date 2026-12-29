import { Icon } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .stage {
    --warm: #fa7746;
    --aqua: #00bba2;
    --aura: color-mix(in srgb, var(--ink) 26%, transparent);
  }
  .console {
    display: grid;
    gap: 10px;
    min-width: 200px;
    padding: 13px 16px;
    isolation: isolate;
    box-shadow: 0 15px 38px #0002;
    background: var(--paper);
    border-radius: 22px;
  }
  .band,
  .node,
  .bay {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: none;
    gap: 12px;
    white-space: nowrap;
    line-height: 1.25;
    font-variant-numeric: tabular-nums;
  }
  .bay {
    flex-direction: column;
    gap: 7px;
  }
  .node {
    position: relative;
    border-radius: 9px;
    gap: 4px;
    font-weight: 650;
  }
  .node svg {
    flex: none;
  }
  .copy {
    font-size: 14px;
    padding: 3px 4px;
  }
  .seal {
    color: var(--inktext);
    width: 35px;
    height: 35px;
    background: var(--soft);
    border-radius: 12px;
  }
  .keycap {
    font:
      650 13px/1.25 ui-monospace,
      monospace;
    background: var(--bx-low);
    box-shadow: 0 2px 0 var(--border);
    padding: 6px 8px;
  }
  .field {
    padding: 7px 11px;
    border: 1px solid var(--ink);
    box-shadow: 0 0 0 3px var(--aura);
    min-width: 91px;
    justify-content: flex-start;
  }
  .field i {
    height: 16px;
    width: 2px;
    background: var(--ink);
  }
  .digits {
    color: var(--inktext);
    font-weight: 780;
    font-size: 23px;
    letter-spacing: -0.4px;
  }
  @keyframes phase1 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(-12px, 0px) rotate(-12deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat1 {
    animation: phase1 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase2 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(-5px, 0px) rotate(-6deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat2 {
    animation: phase2 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase3 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(2px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat3 {
    animation: phase3 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase4 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(9px, 0px) rotate(6deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat4 {
    animation: phase4 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase5 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(16px, 0px) rotate(12deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat5 {
    animation: phase5 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase6 {
    0% {
      stroke-dashoffset: 1;
    }
    20% {
      stroke-dashoffset: 0.65;
    }
    40% {
      stroke-dashoffset: 0.05;
    }
    60% {
      stroke-dashoffset: 0;
    }
    80% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: 1;
    }
  }
  .beat6 {
    animation: phase6 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase7 {
    0% {
      stroke-dashoffset: 1;
    }
    20% {
      stroke-dashoffset: 0.65;
    }
    40% {
      stroke-dashoffset: 0.05;
    }
    60% {
      stroke-dashoffset: 0;
    }
    80% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: 1;
    }
  }
  .beat7 {
    animation: phase7 var(--d) var(--ease) calc(var(--d) * -0.14) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase8 {
    0% {
      stroke-dashoffset: 1;
    }
    20% {
      stroke-dashoffset: 0.65;
    }
    40% {
      stroke-dashoffset: 0.05;
    }
    60% {
      stroke-dashoffset: 0;
    }
    80% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: 1;
    }
  }
  .beat8 {
    animation: phase8 var(--d) var(--ease) calc(var(--d) * -0.28) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase9 {
    0% {
      stroke-dashoffset: 1;
    }
    20% {
      stroke-dashoffset: 0.65;
    }
    40% {
      stroke-dashoffset: 0.05;
    }
    60% {
      stroke-dashoffset: 0;
    }
    80% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: 1;
    }
  }
  .beat9 {
    animation: phase9 var(--d) var(--ease) calc(var(--d) * -0.42) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase10 {
    0% {
      stroke-dashoffset: 1;
    }
    20% {
      stroke-dashoffset: 0.65;
    }
    40% {
      stroke-dashoffset: 0.05;
    }
    60% {
      stroke-dashoffset: 0;
    }
    80% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: 1;
    }
  }
  .beat10 {
    animation: phase10 var(--d) var(--ease) calc(var(--d) * -0.08) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase11 {
    0% {
      stroke-dashoffset: 1;
    }
    20% {
      stroke-dashoffset: 0.65;
    }
    40% {
      stroke-dashoffset: 0.05;
    }
    60% {
      stroke-dashoffset: 0;
    }
    80% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: 1;
    }
  }
  .beat11 {
    animation: phase11 var(--d) var(--ease) calc(var(--d) * -0.22) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase12 {
    0% {
      stroke-dashoffset: 1;
    }
    20% {
      stroke-dashoffset: 0.65;
    }
    40% {
      stroke-dashoffset: 0.05;
    }
    60% {
      stroke-dashoffset: 0;
    }
    80% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: 1;
    }
  }
  .beat12 {
    animation: phase12 var(--d) var(--ease) calc(var(--d) * -0.36) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase13 {
    0% {
      stroke-dashoffset: 1;
    }
    20% {
      stroke-dashoffset: 0.65;
    }
    40% {
      stroke-dashoffset: 0.05;
    }
    60% {
      stroke-dashoffset: 0;
    }
    80% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: 1;
    }
  }
  .beat13 {
    animation: phase13 var(--d) var(--ease) calc(var(--d) * -0.5) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase14 {
    0% {
      stroke-dashoffset: 1;
    }
    20% {
      stroke-dashoffset: 0.65;
    }
    40% {
      stroke-dashoffset: 0.05;
    }
    60% {
      stroke-dashoffset: 0;
    }
    80% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: 1;
    }
  }
  .beat14 {
    animation: phase14 var(--d) var(--ease) calc(var(--d) * -0.16) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase15 {
    0% {
      stroke-dashoffset: 1;
    }
    20% {
      stroke-dashoffset: 0.65;
    }
    40% {
      stroke-dashoffset: 0.05;
    }
    60% {
      stroke-dashoffset: 0;
    }
    80% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: 1;
    }
  }
  .beat15 {
    animation: phase15 var(--d) var(--ease) calc(var(--d) * -0.3) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase16 {
    0% {
      stroke-dashoffset: 1;
    }
    20% {
      stroke-dashoffset: 0.65;
    }
    40% {
      stroke-dashoffset: 0.05;
    }
    60% {
      stroke-dashoffset: 0;
    }
    80% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: 1;
    }
  }
  .beat16 {
    animation: phase16 var(--d) var(--ease) calc(var(--d) * -0.44) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase17 {
    0% {
      stroke-dashoffset: 1;
    }
    20% {
      stroke-dashoffset: 0.65;
    }
    40% {
      stroke-dashoffset: 0.05;
    }
    60% {
      stroke-dashoffset: 0;
    }
    80% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: 1;
    }
  }
  .beat17 {
    animation: phase17 var(--d) var(--ease) calc(var(--d) * -0.58) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase18 {
    0% {
      stroke-dashoffset: 1;
    }
    20% {
      stroke-dashoffset: 0.65;
    }
    40% {
      stroke-dashoffset: 0.05;
    }
    60% {
      stroke-dashoffset: 0;
    }
    80% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: 1;
    }
  }
  .beat18 {
    animation: phase18 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase19 {
    0% {
      opacity: 0;
      transform: scale(0.35) rotate(-20deg);
    }
    20% {
      opacity: 0;
      transform: scale(0.45);
    }
    40% {
      opacity: 1;
      transform: scale(1.18);
    }
    60% {
      opacity: 1;
      transform: scale(1);
    }
    80% {
      opacity: 1;
      transform: scale(1);
    }
    100% {
      opacity: 0;
      transform: scale(0.35) rotate(-20deg);
    }
  }
  .beat19 {
    animation: phase19 var(--d) var(--ease) calc(var(--d) * -0.08) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="console">
        <div class="band">
          <div class="node  ">
            <svg
              width="100"
              height="56"
              viewBox="-50 -28 100 56"
              stroke-linecap="round"
              stroke-linejoin="round"
              overflow="visible"
            >
              <g class="beat1">
                <rect x="-31" y="-17" width="41" height="28" rx="4" fill="var(--ink)" />
                <path d="M-26 -8L0 -8" stroke="var(--paper)" stroke-width="2" fill="none" />
              </g>
              <g class="beat2">
                <rect x="-25" y="-15" width="41" height="28" rx="4" fill="var(--warm)" />
                <path d="M-20 -6L6 -6" stroke="var(--paper)" stroke-width="2" fill="none" />
              </g>
              <g class="beat3">
                <rect x="-19" y="-13" width="41" height="28" rx="4" fill="var(--aqua)" />
                <path d="M-14 -4L12 -4" stroke="var(--paper)" stroke-width="2" fill="none" />
              </g>
              <g class="beat4">
                <rect x="-13" y="-11" width="41" height="28" rx="4" fill="var(--ink)" />
                <path d="M-8 -2L18 -2" stroke="var(--paper)" stroke-width="2" fill="none" />
              </g>
              <g class="beat5">
                <rect x="-7" y="-9" width="41" height="28" rx="4" fill="var(--warm)" />
                <path d="M-2 0L24 0" stroke="var(--paper)" stroke-width="2" fill="none" />
              </g>
            </svg>
          </div>
          <div class="node  ">
            <svg
              width="100"
              height="56"
              viewBox="-50 -28 100 56"
              stroke-linecap="round"
              stroke-linejoin="round"
              overflow="visible"
            >
              <path
                class="beat6"
                d="M-36 -17L35 -19.5"
                stroke="var(--ink)"
                stroke-width="1.7"
                fill="none"
                pathLength="1"
              />
              <path
                class="beat7"
                d="M-36 -17L35 -6.5"
                stroke="var(--warm)"
                stroke-width="1.7"
                fill="none"
                pathLength="1"
              />
              <path
                class="beat8"
                d="M-36 -17L35 6.5"
                stroke="var(--aqua)"
                stroke-width="1.7"
                fill="none"
                pathLength="1"
              />
              <path
                class="beat9"
                d="M-36 -17L35 19.5"
                stroke="var(--ink)"
                stroke-width="1.7"
                fill="none"
                pathLength="1"
              />
              <path
                class="beat10"
                d="M-36 0L35 -19.5"
                stroke="var(--warm)"
                stroke-width="1.7"
                fill="none"
                pathLength="1"
              />
              <path
                class="beat11"
                d="M-36 0L35 -6.5"
                stroke="var(--aqua)"
                stroke-width="1.7"
                fill="none"
                pathLength="1"
              />
              <path
                class="beat12"
                d="M-36 0L35 6.5"
                stroke="var(--ink)"
                stroke-width="1.7"
                fill="none"
                pathLength="1"
              />
              <path
                class="beat13"
                d="M-36 0L35 19.5"
                stroke="var(--warm)"
                stroke-width="1.7"
                fill="none"
                pathLength="1"
              />
              <path
                class="beat14"
                d="M-36 17L35 -19.5"
                stroke="var(--aqua)"
                stroke-width="1.7"
                fill="none"
                pathLength="1"
              />
              <path
                class="beat15"
                d="M-36 17L35 -6.5"
                stroke="var(--ink)"
                stroke-width="1.7"
                fill="none"
                pathLength="1"
              />
              <path
                class="beat16"
                d="M-36 17L35 6.5"
                stroke="var(--warm)"
                stroke-width="1.7"
                fill="none"
                pathLength="1"
              />
              <path
                class="beat17"
                d="M-36 17L35 19.5"
                stroke="var(--aqua)"
                stroke-width="1.7"
                fill="none"
                pathLength="1"
              />
              <circle cx="-36" cy="-17" r="5" fill="var(--fg)" />
              <circle cx="-36" cy="0" r="5" fill="var(--fg)" />
              <circle cx="-36" cy="17" r="5" fill="var(--fg)" />
              <circle cx="35" cy="-19.5" r="4" fill="var(--ink)" />
              <circle cx="35" cy="-6.5" r="4" fill="var(--ink)" />
              <circle cx="35" cy="6.5" r="4" fill="var(--ink)" />
              <circle cx="35" cy="19.5" r="4" fill="var(--ink)" />
            </svg>
          </div>
        </div>
        <div class="band">
          <div class="node seal ">
            <Icon name="check" size={21} />
          </div>
          <div class="node  beat19">
            <svg
              width="55"
              height="52"
              viewBox="-27.5 -26 55 52"
              stroke-linecap="round"
              stroke-linejoin="round"
              overflow="visible"
            >
              <circle cx="0" cy="0" r="19" fill="none" stroke="var(--soft)" stroke-width="7" />
              <path
                d="M1.34 -18.95 A19 19 0 1 1 -11.18 15.36"
                stroke="var(--aqua)"
                stroke-width="4"
                fill="none"
              />
              <path
                class="beat18"
                d="M-9 0L-2 7L10 -7"
                stroke="var(--aqua)"
                stroke-width="4"
                fill="none"
                pathLength="1"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
