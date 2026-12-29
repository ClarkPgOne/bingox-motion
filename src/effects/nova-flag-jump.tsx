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
      transform: translate(-38px, 13px) rotate(0deg) scale(1, 1);
    }
    8.33% {
      transform: translate(-32.91px, 6.94px) rotate(0deg) scale(1, 1);
    }
    16.67% {
      transform: translate(-19px, -7.51px) rotate(0deg) scale(1, 1);
    }
    25% {
      transform: translate(0px, -16px) rotate(0deg) scale(1, 1);
    }
    33.33% {
      transform: translate(19px, -7.51px) rotate(0deg) scale(1, 1);
    }
    41.67% {
      transform: translate(32.91px, 6.94px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(38px, 13px) rotate(0deg) scale(1, 1);
    }
    58.33% {
      transform: translate(32.91px, 6.94px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(19px, -7.51px) rotate(0deg) scale(1, 1);
    }
    75% {
      transform: translate(0px, -16px) rotate(0deg) scale(1, 1);
    }
    83.33% {
      transform: translate(-19px, -7.51px) rotate(0deg) scale(1, 1);
    }
    91.67% {
      transform: translate(-32.91px, 6.94px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(-38px, 13px) rotate(0deg) scale(1, 1);
    }
  }
  .beat2 {
    animation: phase2 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase3 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.02, 1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.02, 1);
    }
  }
  .beat3 {
    animation: phase3 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: left;
  }
  @keyframes phase4 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.02, 1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.02, 1);
    }
  }
  .beat4 {
    animation: phase4 var(--d) var(--ease) calc(var(--d) * -0.12) infinite both;
    transform-box: fill-box;
    transform-origin: left;
  }
  @keyframes phase5 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.02, 1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.02, 1);
    }
  }
  .beat5 {
    animation: phase5 var(--d) var(--ease) calc(var(--d) * -0.24) infinite both;
    transform-box: fill-box;
    transform-origin: left;
  }
  @keyframes phase6 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.02, 1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.02, 1);
    }
  }
  .beat6 {
    animation: phase6 var(--d) var(--ease) calc(var(--d) * -0.36) infinite both;
    transform-box: fill-box;
    transform-origin: left;
  }
  @keyframes phase7 {
    0% {
      opacity: 0.9;
      transform: scale(0.15);
    }
    50% {
      opacity: 0;
      transform: scale(1.6);
    }
    100% {
      opacity: 0;
      transform: scale(1.6);
    }
  }
  .beat7 {
    animation: phase7 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase8 {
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
  .beat8 {
    animation: phase8 var(--d) var(--ease) calc(var(--d) * -0.08) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="console">
        <div class="band">
          <div class="node seal ">
            <Icon name="book" size={21} />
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
              <path d="M-39 14L-22 14M22 14H39" stroke="var(--inktext)" stroke-width="5" fill="none" />
              <path
                class="beat1"
                d="M-29 14Q0 -44 29 14"
                stroke="var(--warm)"
                stroke-width="3"
                fill="none"
                pathLength="1"
              />
              <g class="beat2">
                <circle cx="0" cy="0" r="6" fill="var(--ink)" />
              </g>
            </svg>
          </div>
        </div>
        <div class="band">
          <div class="node  ">
            <svg
              width="61"
              height="56"
              viewBox="-30.5 -28 61 56"
              stroke-linecap="round"
              stroke-linejoin="round"
              overflow="visible"
            >
              <rect x="-18" y="-24" width="36" height="48" rx="4" fill="var(--soft)" />
              <g class="beat3">
                <rect x="-13" y="-15" width="26" height="4" rx="3" fill="var(--inktext)" />
              </g>
              <g class="beat4">
                <rect x="-13" y="-7" width="26" height="4" rx="3" fill="var(--dim)" />
              </g>
              <g class="beat5">
                <rect x="-13" y="1" width="26" height="4" rx="3" fill="var(--dim)" />
              </g>
              <g class="beat6">
                <rect x="-13" y="9" width="16" height="4" rx="3" fill="var(--dim)" />
              </g>
              <g class="beat7">
                <circle cx="14" cy="15" r="7" fill="var(--warm)" />
              </g>
            </svg>
          </div>
          <div class="node keycap beat8">Pg 88</div>
        </div>
      </div>
    </section>
  )
}
