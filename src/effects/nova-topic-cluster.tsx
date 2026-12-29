import { Icon, Tag } from '@bingox/ui'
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
    background: linear-gradient(152deg, var(--paper) 55%, var(--soft));
    border: 1px solid var(--border);
    box-shadow: 0 10px 27px #12123326;
    border-radius: 22px 22px 5px 22px;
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
  .beat1 {
    animation: phase1 var(--d) var(--ease) calc(var(--d) * -0.18) infinite both;
    transform-box: fill-box;
    transform-origin: center;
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
    animation: phase2 var(--d) var(--ease) calc(var(--d) * -0.11) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase3 {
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
  .beat3 {
    animation: phase3 var(--d) var(--ease) calc(var(--d) * -0.08) infinite both;
    transform-box: fill-box;
    transform-origin: center;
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
    animation: phase4 var(--d) var(--ease) calc(var(--d) * -0.11) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase5 {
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
  .beat5 {
    animation: phase5 var(--d) var(--ease) calc(var(--d) * -0.18) infinite both;
    transform-box: fill-box;
    transform-origin: center;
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
    animation: phase6 var(--d) var(--ease) calc(var(--d) * -0.16) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase7 {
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
  .beat7 {
    animation: phase7 var(--d) var(--ease) calc(var(--d) * -0.08) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase8 {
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
  .beat8 {
    animation: phase8 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase9 {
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
  .beat9 {
    animation: phase9 var(--d) var(--ease) calc(var(--d) * -0.08) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase10 {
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
  .beat10 {
    animation: phase10 var(--d) var(--ease) calc(var(--d) * -0.16) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase11 {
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
  .beat11 {
    animation: phase11 var(--d) var(--ease) calc(var(--d) * -0.18) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase12 {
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
  .beat12 {
    animation: phase12 var(--d) var(--ease) calc(var(--d) * -0.11) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase13 {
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
  .beat13 {
    animation: phase13 var(--d) var(--ease) calc(var(--d) * -0.08) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase14 {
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
  .beat14 {
    animation: phase14 var(--d) var(--ease) calc(var(--d) * -0.11) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase15 {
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
  .beat15 {
    animation: phase15 var(--d) var(--ease) calc(var(--d) * -0.18) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase16 {
    0% {
      transform: translate(-30px, -21px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 7px) rotate(0deg) scale(0.72, 0.72);
    }
    100% {
      transform: translate(0px, 22px) rotate(0deg) scale(0.01, 0.01);
    }
  }
  .beat16 {
    animation: phase16 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase17 {
    0% {
      transform: translate(-15px, -21px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 7px) rotate(0deg) scale(0.72, 0.72);
    }
    100% {
      transform: translate(0px, 22px) rotate(0deg) scale(0.01, 0.01);
    }
  }
  .beat17 {
    animation: phase17 var(--d) var(--ease) calc(var(--d) * -0.2) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase18 {
    0% {
      transform: translate(0px, -21px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 7px) rotate(0deg) scale(0.72, 0.72);
    }
    100% {
      transform: translate(0px, 22px) rotate(0deg) scale(0.01, 0.01);
    }
  }
  .beat18 {
    animation: phase18 var(--d) var(--ease) calc(var(--d) * -0.4) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase19 {
    0% {
      transform: translate(15px, -21px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 7px) rotate(0deg) scale(0.72, 0.72);
    }
    100% {
      transform: translate(0px, 22px) rotate(0deg) scale(0.01, 0.01);
    }
  }
  .beat19 {
    animation: phase19 var(--d) var(--ease) calc(var(--d) * -0.6) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase20 {
    0% {
      transform: translate(30px, -21px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 7px) rotate(0deg) scale(0.72, 0.72);
    }
    100% {
      transform: translate(0px, 22px) rotate(0deg) scale(0.01, 0.01);
    }
  }
  .beat20 {
    animation: phase20 var(--d) var(--ease) calc(var(--d) * -0.8) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase21 {
    0% {
      opacity: 0;
      transform: translateX(-26px);
    }
    33.33% {
      opacity: 1;
      transform: translateX(1px);
    }
    66.67% {
      opacity: 1;
      transform: none;
    }
    100% {
      opacity: 0;
      transform: translateX(-26px);
    }
  }
  .beat21 {
    animation: phase21 var(--d) var(--ease) calc(var(--d) * -0.06) infinite both;
  }
  @keyframes phase22 {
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
  .beat22 {
    animation: phase22 var(--d) var(--ease) calc(var(--d) * -0.08) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="console">
        <div class="band">
          <div class="bay">
            <div class="node seal ">
              <Icon name="list" size={21} />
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
                <g transform="translate(-34 -16)">
                  <g class="beat1">
                    <circle cx="0" cy="0" r="6" fill="var(--aqua)" />
                  </g>
                </g>
                <g transform="translate(-17 -16)">
                  <g class="beat2">
                    <circle cx="0" cy="0" r="6" fill="var(--aqua)" />
                  </g>
                </g>
                <g transform="translate(0 -16)">
                  <g class="beat3">
                    <circle cx="0" cy="0" r="6" fill="var(--aqua)" />
                  </g>
                </g>
                <g transform="translate(17 -16)">
                  <g class="beat4">
                    <circle cx="0" cy="0" r="6" fill="var(--aqua)" />
                  </g>
                </g>
                <g transform="translate(34 -16)">
                  <g class="beat5">
                    <circle cx="0" cy="0" r="6" fill="var(--aqua)" />
                  </g>
                </g>
                <g transform="translate(-34 0)">
                  <g class="beat6">
                    <circle cx="0" cy="0" r="6" fill="var(--ink)" />
                  </g>
                </g>
                <g transform="translate(-17 0)">
                  <g class="beat7">
                    <circle cx="0" cy="0" r="6" fill="var(--ink)" />
                  </g>
                </g>
                <g transform="translate(0 0)">
                  <g class="beat8">
                    <circle cx="0" cy="0" r="6" fill="var(--ink)" />
                  </g>
                </g>
                <g transform="translate(17 0)">
                  <g class="beat9">
                    <circle cx="0" cy="0" r="6" fill="var(--ink)" />
                  </g>
                </g>
                <g transform="translate(34 0)">
                  <g class="beat10">
                    <circle cx="0" cy="0" r="6" fill="var(--ink)" />
                  </g>
                </g>
                <g transform="translate(-34 16)">
                  <g class="beat11">
                    <circle cx="0" cy="0" r="6" fill="var(--aqua)" />
                  </g>
                </g>
                <g transform="translate(-17 16)">
                  <g class="beat12">
                    <circle cx="0" cy="0" r="6" fill="var(--aqua)" />
                  </g>
                </g>
                <g transform="translate(0 16)">
                  <g class="beat13">
                    <circle cx="0" cy="0" r="6" fill="var(--aqua)" />
                  </g>
                </g>
                <g transform="translate(17 16)">
                  <g class="beat14">
                    <circle cx="0" cy="0" r="6" fill="var(--aqua)" />
                  </g>
                </g>
                <g transform="translate(34 16)">
                  <g class="beat15">
                    <circle cx="0" cy="0" r="6" fill="var(--aqua)" />
                  </g>
                </g>
              </svg>
            </div>
          </div>
          <div class="node  beat21">
            <svg
              width="100"
              height="56"
              viewBox="-50 -28 100 56"
              stroke-linecap="round"
              stroke-linejoin="round"
              overflow="visible"
            >
              <path
                d="M-42 -20H42L10 9V18H-10V9Z"
                stroke="var(--border)"
                stroke-width="2"
                fill="var(--soft)"
              />
              <g class="beat16">
                <circle cx="0" cy="0" r="4" fill="var(--ink)" />
              </g>
              <g class="beat17">
                <circle cx="0" cy="0" r="4" fill="var(--warm)" />
              </g>
              <g class="beat18">
                <circle cx="0" cy="0" r="4" fill="var(--aqua)" />
              </g>
              <g class="beat19">
                <circle cx="0" cy="0" r="4" fill="var(--ink)" />
              </g>
              <g class="beat20">
                <circle cx="0" cy="0" r="4" fill="var(--warm)" />
              </g>
            </svg>
          </div>
        </div>
        <div class="band">
          <div class="node  beat22">
            <Tag tone="primary" dot>
              Part II
            </Tag>
          </div>
        </div>
      </div>
    </section>
  )
}
