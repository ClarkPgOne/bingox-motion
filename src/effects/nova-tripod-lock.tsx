import { Icon, Tag } from '@bingox/ui'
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
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(-11px, -7px) rotate(0deg) scale(1, 1);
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
      transform: translate(11px, -7px) rotate(0deg) scale(1, 1);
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
      transform: translate(-11px, 7px) rotate(0deg) scale(1, 1);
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
      transform: translate(11px, 7px) rotate(0deg) scale(1, 1);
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
    animation: phase5 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase6 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(84px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat6 {
    animation: phase6 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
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
    animation: phase8 var(--d) var(--ease) calc(var(--d) * -0.04) infinite both;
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
    animation: phase9 var(--d) var(--ease) calc(var(--d) * -0.09) infinite both;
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
    animation: phase10 var(--d) var(--ease) calc(var(--d) * -0.14) infinite both;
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
    animation: phase11 var(--d) var(--ease) calc(var(--d) * -0.18) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase12 {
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
  .beat12 {
    animation: phase12 var(--d) var(--ease) calc(var(--d) * -0.06) infinite both;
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
                <path d="M-14 -17h-12v10" stroke="var(--ink)" stroke-width="3" fill="none" />
              </g>
              <g class="beat2">
                <path d="M14 -17h12v10" stroke="var(--ink)" stroke-width="3" fill="none" />
              </g>
              <g class="beat3">
                <path d="M-14 17h-12v-10" stroke="var(--ink)" stroke-width="3" fill="none" />
              </g>
              <g class="beat4">
                <path d="M14 17h12v-10" stroke="var(--ink)" stroke-width="3" fill="none" />
              </g>
              <g class="beat5">
                <circle cx="0" cy="0" r="10" fill="var(--warm)" />
              </g>
              <g class="beat6">
                <circle cx="-42" cy="0" r="2" fill="var(--fg)" />
              </g>
            </svg>
          </div>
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
                class="beat7"
                d="M-5 5A5 6 0 1 1 5 5q-1 12 -7 14"
                stroke="var(--inktext)"
                stroke-width="2"
                fill="none"
                pathLength="1"
              />
              <path
                class="beat8"
                d="M-9 5A9 10 0 1 1 9 5q-1 12 -7 14"
                stroke="var(--ink)"
                stroke-width="2"
                fill="none"
                pathLength="1"
              />
              <path
                class="beat9"
                d="M-13 5A13 14 0 1 1 13 5q-1 12 -7 14"
                stroke="var(--inktext)"
                stroke-width="2"
                fill="none"
                pathLength="1"
              />
              <path
                class="beat10"
                d="M-17 5A17 18 0 1 1 17 5q-1 12 -7 14"
                stroke="var(--ink)"
                stroke-width="2"
                fill="none"
                pathLength="1"
              />
              <path
                class="beat11"
                d="M-21 5A21 22 0 1 1 21 5q-1 12 -7 14"
                stroke="var(--inktext)"
                stroke-width="2"
                fill="none"
                pathLength="1"
              />
            </svg>
          </div>
        </div>
        <div class="band">
          <div class="node  beat12">
            <Tag tone="primary" dot>
              Fixed
            </Tag>
          </div>
          <div class="node seal ">
            <Icon name="eye" size={21} />
          </div>
        </div>
      </div>
    </section>
  )
}
