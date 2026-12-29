import { Button, Tag } from '@bingox/ui'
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
  .beat2 {
    animation: phase2 var(--d) var(--ease) calc(var(--d) * -0.04) infinite both;
    stroke-dasharray: 1;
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
    animation: phase3 var(--d) var(--ease) calc(var(--d) * -0.09) infinite both;
    stroke-dasharray: 1;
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
    animation: phase4 var(--d) var(--ease) calc(var(--d) * -0.14) infinite both;
    stroke-dasharray: 1;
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
    animation: phase5 var(--d) var(--ease) calc(var(--d) * -0.18) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase6 {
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
  .beat6 {
    animation: phase6 var(--d) var(--ease) calc(var(--d) * -0.06) infinite both;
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
    animation: phase7 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    stroke-dasharray: 1;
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
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="console">
        <div class="band">
          <div class="node  ">
            <svg
              width="60"
              height="56"
              viewBox="-30 -28 60 56"
              stroke-linecap="round"
              stroke-linejoin="round"
              overflow="visible"
            >
              <path
                class="beat1"
                d="M-5 5A5 6 0 1 1 5 5q-1 12 -7 14"
                stroke="var(--inktext)"
                stroke-width="2"
                fill="none"
                pathLength="1"
              />
              <path
                class="beat2"
                d="M-9 5A9 10 0 1 1 9 5q-1 12 -7 14"
                stroke="var(--ink)"
                stroke-width="2"
                fill="none"
                pathLength="1"
              />
              <path
                class="beat3"
                d="M-13 5A13 14 0 1 1 13 5q-1 12 -7 14"
                stroke="var(--inktext)"
                stroke-width="2"
                fill="none"
                pathLength="1"
              />
              <path
                class="beat4"
                d="M-17 5A17 18 0 1 1 17 5q-1 12 -7 14"
                stroke="var(--ink)"
                stroke-width="2"
                fill="none"
                pathLength="1"
              />
              <path
                class="beat5"
                d="M-21 5A21 22 0 1 1 21 5q-1 12 -7 14"
                stroke="var(--inktext)"
                stroke-width="2"
                fill="none"
                pathLength="1"
              />
            </svg>
          </div>
          <div class="bay">
            <div class="node  ">
              <Tag tone="primary" dot>
                Touch
              </Tag>
            </div>
            <div class="node keycap beat6">3 of 3</div>
          </div>
        </div>
        <div class="band">
          <div class="node  beat8">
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
                class="beat7"
                d="M-9 0L-2 7L10 -7"
                stroke="var(--aqua)"
                stroke-width="4"
                fill="none"
                pathLength="1"
              />
            </svg>
          </div>
          <div class="node  ">
            <Button variant="primary" size="sm">
              Finish
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
