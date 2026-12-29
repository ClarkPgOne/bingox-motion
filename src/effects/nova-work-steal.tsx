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
    box-shadow:
      0 0 0 1px var(--border),
      0 7px 0 -2px var(--soft),
      0 13px 0 -4px var(--ink),
      0 19px 25px #12002826;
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
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(74px, 0px) rotate(0deg) scale(1, 1);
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
      transform: translate(74px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat2 {
    animation: phase2 var(--d) var(--ease) calc(var(--d) * -0.17) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase3 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(74px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat3 {
    animation: phase3 var(--d) var(--ease) calc(var(--d) * -0.34) infinite both;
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
  .beat5 {
    animation: phase5 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase6 {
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
  .beat6 {
    animation: phase6 var(--d) var(--ease) calc(var(--d) * -0.11) infinite both;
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
              <path d="M-38 -16L38 -16" stroke="var(--border)" stroke-width="5" fill="none" />
              <g class="beat1">
                <circle cx="-37" cy="-16" r="6" fill="var(--ink)" />
              </g>
              <path d="M-38 0L38 0" stroke="var(--border)" stroke-width="5" fill="none" />
              <g class="beat2">
                <circle cx="-37" cy="0" r="6" fill="var(--warm)" />
              </g>
              <path d="M-38 16L38 16" stroke="var(--border)" stroke-width="5" fill="none" />
              <g class="beat3">
                <circle cx="-37" cy="16" r="6" fill="var(--aqua)" />
              </g>
              <path d="M35 -23L35 23" stroke="var(--fg)" stroke-width="1.3" fill="none" />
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
              <path d="M-39 14L-22 14M22 14H39" stroke="var(--inktext)" stroke-width="5" fill="none" />
              <path
                class="beat4"
                d="M-29 14Q0 -44 29 14"
                stroke="var(--warm)"
                stroke-width="3"
                fill="none"
                pathLength="1"
              />
              <g class="beat5">
                <circle cx="0" cy="0" r="6" fill="var(--ink)" />
              </g>
            </svg>
          </div>
        </div>
        <div class="band">
          <div class="node seal ">
            <Icon name="user" size={21} />
          </div>
          <div class="node keycap ">Idle</div>
          <div class="node keycap beat6">Busy</div>
        </div>
      </div>
    </section>
  )
}
