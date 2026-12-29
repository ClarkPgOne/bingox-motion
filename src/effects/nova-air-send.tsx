import { Avatar, Icon } from '@bingox/ui'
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
    100% {
      transform: translate(0px, 0px) rotate(360deg) scale(1, 1);
    }
  }
  .beat1 {
    animation: phase1 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase2 {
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
  .beat2 {
    animation: phase2 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase3 {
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
  .beat3 {
    animation: phase3 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase4 {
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
  .beat4 {
    animation: phase4 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase5 {
    0% {
      transform: translate(-31px, 13px) rotate(0deg) scale(1, 1);
    }
    25% {
      transform: translate(-21px, -8px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(12px, 4px) rotate(50deg) scale(1, 1);
    }
    75% {
      transform: translate(36px, -12px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(-31px, 13px) rotate(0deg) scale(1, 1);
    }
  }
  .beat5 {
    animation: phase5 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase6 {
    0% {
      transform: translate(0px, 5px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, -6px) rotate(-4deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 5px) rotate(0deg) scale(1, 1);
    }
  }
  .beat6 {
    animation: phase6 var(--d) var(--ease) calc(var(--d) * -0.08) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="console">
        <div class="band">
          <div class="bay">
            <div class="node seal ">
              <Icon name="external" size={21} />
            </div>
            <div class="node  ">
              <svg
                width="62"
                height="56"
                viewBox="-31 -28 62 56"
                stroke-linecap="round"
                stroke-linejoin="round"
                overflow="visible"
              >
                <circle cx="0" cy="0" r="22" fill="none" stroke="var(--dim)" stroke-width="1" />
                <circle cx="0" cy="0" r="14" fill="none" stroke="var(--border)" stroke-width="1" />
                <g class="beat1">
                  <path
                    d="M0 0L20 -10A22 22 0 0 1 20 10Z"
                    stroke="var(--ink)"
                    stroke-width="1"
                    fill="var(--soft)"
                  />
                  <circle cx="-20" cy="0" r="1" fill="var(--soft)" />
                </g>
                <g class="beat2">
                  <circle cx="-9" cy="8" r="7" fill="var(--aqua)" />
                </g>
                <g class="beat3">
                  <circle cx="12" cy="-7" r="7" fill="var(--warm)" />
                </g>
              </svg>
            </div>
          </div>
          <div class="bay">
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
                  class="beat4"
                  d="M-42 16Q-27 -27 7 -5T39 -16"
                  stroke="var(--inktext)"
                  stroke-width="2"
                  fill="none"
                  pathLength="1"
                />
                <g class="beat5">
                  <path
                    d="M-12 -3L10 -7L0 10L-2 1Z"
                    stroke="var(--warm)"
                    stroke-width="2"
                    fill="var(--warm)"
                  />
                </g>
              </svg>
            </div>
            <div class="node  beat6">
              <Avatar name="Sky" size={34} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
