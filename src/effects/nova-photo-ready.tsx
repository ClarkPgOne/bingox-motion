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
  .beat1 {
    animation: phase1 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
  @keyframes phase2 {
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
      transform: translate(11px, -7px) rotate(0deg) scale(1, 1);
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
      transform: translate(-11px, 7px) rotate(0deg) scale(1, 1);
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
      transform: translate(11px, 7px) rotate(0deg) scale(1, 1);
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
    animation: phase6 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase7 {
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
    animation: phase8 var(--d) var(--ease) calc(var(--d) * -0.06) infinite both;
  }
  @keyframes phase9 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(39px, 0px) rotate(90deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat9 {
    animation: phase9 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase10 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(-28.76px, 12.83px) rotate(102deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat10 {
    animation: phase10 var(--d) var(--ease) calc(var(--d) * -0.02) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase11 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(3.41px, -18.93px) rotate(114deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat11 {
    animation: phase11 var(--d) var(--ease) calc(var(--d) * -0.05) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase12 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(23.73px, 15.08px) rotate(126deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat12 {
    animation: phase12 var(--d) var(--ease) calc(var(--d) * -0.07) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase13 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(-38.4px, -3.31px) rotate(138deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat13 {
    animation: phase13 var(--d) var(--ease) calc(var(--d) * -0.09) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase14 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(32.91px, -10.19px) rotate(150deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat14 {
    animation: phase14 var(--d) var(--ease) calc(var(--d) * -0.11) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase15 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(-10.13px, 18.35px) rotate(162deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat15 {
    animation: phase15 var(--d) var(--ease) calc(var(--d) * -0.14) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase16 {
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
  .beat16 {
    animation: phase16 var(--d) var(--ease) calc(var(--d) * -0.08) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="console">
        <div class="band">
          <div class="node seal beat1">
            <Icon name="eye" size={21} />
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
              <g class="beat2">
                <path d="M-14 -17h-12v10" stroke="var(--ink)" stroke-width="3" fill="none" />
              </g>
              <g class="beat3">
                <path d="M14 -17h12v10" stroke="var(--ink)" stroke-width="3" fill="none" />
              </g>
              <g class="beat4">
                <path d="M-14 17h-12v-10" stroke="var(--ink)" stroke-width="3" fill="none" />
              </g>
              <g class="beat5">
                <path d="M14 17h12v-10" stroke="var(--ink)" stroke-width="3" fill="none" />
              </g>
              <g class="beat6">
                <circle cx="0" cy="0" r="10" fill="var(--warm)" />
              </g>
              <g class="beat7">
                <circle cx="-42" cy="0" r="2" fill="var(--fg)" />
              </g>
            </svg>
          </div>
        </div>
        <div class="band">
          <div class="node keycap beat8">Snap</div>
          <div class="node  beat16">
            <svg
              width="100"
              height="56"
              viewBox="-50 -28 100 56"
              stroke-linecap="round"
              stroke-linejoin="round"
              overflow="visible"
            >
              <g class="beat9">
                <path d="M-6 -7L0 8L7 -3Z" stroke="var(--paper)" stroke-width="1" fill="var(--ink)" />
              </g>
              <g class="beat10">
                <path d="M-6 -7L0 8L7 -3Z" stroke="var(--paper)" stroke-width="1" fill="var(--warm)" />
              </g>
              <g class="beat11">
                <path d="M-6 -7L0 8L7 -3Z" stroke="var(--paper)" stroke-width="1" fill="var(--aqua)" />
              </g>
              <g class="beat12">
                <path d="M-6 -7L0 8L7 -3Z" stroke="var(--paper)" stroke-width="1" fill="var(--ink)" />
              </g>
              <g class="beat13">
                <path d="M-6 -7L0 8L7 -3Z" stroke="var(--paper)" stroke-width="1" fill="var(--warm)" />
              </g>
              <g class="beat14">
                <path d="M-6 -7L0 8L7 -3Z" stroke="var(--paper)" stroke-width="1" fill="var(--aqua)" />
              </g>
              <g class="beat15">
                <path d="M-6 -7L0 8L7 -3Z" stroke="var(--paper)" stroke-width="1" fill="var(--ink)" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
