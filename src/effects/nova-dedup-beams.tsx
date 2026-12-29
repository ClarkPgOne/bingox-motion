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
    background: var(--paper);
    border-top: 4px solid var(--ink);
    box-shadow: 0 10px 32px var(--aura);
    border-radius: 12px;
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
  .beat1 {
    animation: phase1 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase2 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat2 {
    animation: phase2 var(--d) var(--ease) calc(var(--d) * -0.7) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase3 {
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
  .beat3 {
    animation: phase3 var(--d) var(--ease) calc(var(--d) * -0.12) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase4 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat4 {
    animation: phase4 var(--d) var(--ease) calc(var(--d) * -0.8) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase5 {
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
  .beat5 {
    animation: phase5 var(--d) var(--ease) calc(var(--d) * -0.24) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase6 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
  }
  .beat6 {
    animation: phase6 var(--d) var(--ease) calc(var(--d) * -0.9) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase7 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 37px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat7 {
    animation: phase7 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase8 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 12px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat8 {
    animation: phase8 var(--d) var(--ease) calc(var(--d) * -0.13) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase9 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 37px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat9 {
    animation: phase9 var(--d) var(--ease) calc(var(--d) * -0.26) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase10 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 12px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat10 {
    animation: phase10 var(--d) var(--ease) calc(var(--d) * -0.39) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase11 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 37px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat11 {
    animation: phase11 var(--d) var(--ease) calc(var(--d) * -0.52) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase12 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 12px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat12 {
    animation: phase12 var(--d) var(--ease) calc(var(--d) * -0.65) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase13 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 37px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat13 {
    animation: phase13 var(--d) var(--ease) calc(var(--d) * -0.78) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase14 {
    0% {
      clip-path: inset(0 100% 0 0 round 8px);
    }
    33.33% {
      clip-path: inset(0 round 8px);
    }
    66.67% {
      clip-path: inset(0 round 8px);
    }
    100% {
      clip-path: inset(0 100% 0 0 round 8px);
    }
  }
  .beat14 {
    animation: phase14 var(--d) var(--ease) calc(var(--d) * -0.08) infinite both;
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
              <path
                class="beat1"
                d="M-35 0H-16Q0 0 4 -9T33 -18"
                stroke="var(--ink)"
                stroke-width="3"
                fill="none"
                pathLength="1"
              />
              <g class="beat2">
                <circle cx="36" cy="-18" r="5" fill="var(--ink)" />
              </g>
              <path
                class="beat3"
                d="M-35 0H-16Q0 0 4 0T33 0"
                stroke="var(--warm)"
                stroke-width="3"
                fill="none"
                pathLength="1"
              />
              <g class="beat4">
                <circle cx="36" cy="0" r="5" fill="var(--warm)" />
              </g>
              <path
                class="beat5"
                d="M-35 0H-16Q0 0 4 9T33 18"
                stroke="var(--aqua)"
                stroke-width="3"
                fill="none"
                pathLength="1"
              />
              <g class="beat6">
                <circle cx="36" cy="18" r="5" fill="var(--aqua)" />
              </g>
              <circle cx="-36" cy="0" r="7" fill="var(--fg)" />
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
              <path d="M-39 0L-24 0" stroke="var(--fg)" stroke-width="4" fill="none" />
              <path d="M-18 0L-3 0" stroke="var(--fg)" stroke-width="4" fill="none" />
              <path d="M3 0L18 0" stroke="var(--fg)" stroke-width="4" fill="none" />
              <path d="M24 0L39 0" stroke="var(--fg)" stroke-width="4" fill="none" />
              <g class="beat7">
                <circle cx="-36" cy="-19" r="4" fill="var(--ink)" />
              </g>
              <g class="beat8">
                <circle cx="-24" cy="-19" r="4" fill="var(--warm)" />
              </g>
              <g class="beat9">
                <circle cx="-12" cy="-19" r="4" fill="var(--ink)" />
              </g>
              <g class="beat10">
                <circle cx="0" cy="-19" r="4" fill="var(--warm)" />
              </g>
              <g class="beat11">
                <circle cx="12" cy="-19" r="4" fill="var(--ink)" />
              </g>
              <g class="beat12">
                <circle cx="24" cy="-19" r="4" fill="var(--warm)" />
              </g>
              <g class="beat13">
                <circle cx="36" cy="-19" r="4" fill="var(--ink)" />
              </g>
            </svg>
          </div>
        </div>
        <div class="band">
          <div class="node seal ">
            <Icon name="bolt" size={21} />
          </div>
          <div class="node keycap beat14">Top 2</div>
        </div>
      </div>
    </section>
  )
}
