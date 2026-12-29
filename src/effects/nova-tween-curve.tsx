import { Icon } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .stage {
    --warm: #ffad65;
    --aqua: #45e8c1;
    --aura: color-mix(in srgb, var(--ink) 26%, transparent);
  }
  .console {
    display: grid;
    gap: 10px;
    min-width: 200px;
    padding: 13px 16px;
    isolation: isolate;
    background: var(--paper);
    background-image: radial-gradient(var(--border) 0.65px, transparent 0.65px);
    background-size: 9px 9px;
    border: 2px solid var(--paper);
    border-radius: 16px;
    box-shadow: 0 14px 16px #080e291b;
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
      transform: translate(-42px, 12px) rotate(0deg) scale(1, 1);
    }
    20% {
      transform: translate(-18px, -11px) rotate(0deg) scale(1, 1);
    }
    40% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    60% {
      transform: translate(17px, 10px) rotate(0deg) scale(1, 1);
    }
    80% {
      transform: translate(38px, -9px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(-42px, 12px) rotate(0deg) scale(1, 1);
    }
  }
  .beat2 {
    animation: phase2 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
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
    animation: phase3 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase4 {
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
  .beat4 {
    animation: phase4 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase5 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1.08, 0.78);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.83, 1.18);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat5 {
    animation: phase5 var(--d) var(--ease) calc(var(--d) * -0.08) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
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
                d="M-42 13Q-10 -36 0 0T42 -13"
                stroke="var(--inktext)"
                stroke-width="3"
                fill="none"
                pathLength="1"
              />
              <g class="beat2">
                <path d="M0 0L11 -15" stroke="var(--warm)" stroke-width="6" fill="none" />
              </g>
            </svg>
          </div>
          <div class="node seal ">
            <Icon name="layers" size={21} />
          </div>
        </div>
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
              <path d="M-39 14L-22 14M22 14H39" stroke="var(--inktext)" stroke-width="5" fill="none" />
              <path
                class="beat3"
                d="M-29 14Q0 -44 29 14"
                stroke="var(--warm)"
                stroke-width="3"
                fill="none"
                pathLength="1"
              />
              <g class="beat4">
                <circle cx="0" cy="0" r="6" fill="var(--ink)" />
              </g>
            </svg>
          </div>
          <div class="node keycap beat5">Ease</div>
        </div>
      </div>
    </section>
  )
}
