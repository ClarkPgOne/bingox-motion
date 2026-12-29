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
      filter: blur(4px);
      opacity: 0.2;
    }
    33.33% {
      filter: none;
      opacity: 1;
    }
    66.67% {
      filter: none;
      opacity: 1;
    }
    100% {
      filter: blur(4px);
      opacity: 0.2;
    }
  }
  .beat1 {
    animation: phase1 var(--d) var(--ease) calc(var(--d) * -0.03) infinite both;
  }
  @keyframes phase2 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 38px) rotate(0deg) scale(1, 1);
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
      transform: translate(0px, -11.44px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat3 {
    animation: phase3 var(--d) var(--ease) calc(var(--d) * -0.08) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase4 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, -50.37px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat4 {
    animation: phase4 var(--d) var(--ease) calc(var(--d) * -0.16) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase5 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, -42.98px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat5 {
    animation: phase5 var(--d) var(--ease) calc(var(--d) * -0.24) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase6 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 3.92px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat6 {
    animation: phase6 var(--d) var(--ease) calc(var(--d) * -0.32) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase7 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, -11.44px) rotate(0deg) scale(1, 1);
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
      transform: translate(0px, 3.45px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat8 {
    animation: phase8 var(--d) var(--ease) calc(var(--d) * -0.08) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase9 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 15.17px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat9 {
    animation: phase9 var(--d) var(--ease) calc(var(--d) * -0.16) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase10 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 12.94px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat10 {
    animation: phase10 var(--d) var(--ease) calc(var(--d) * -0.24) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase11 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, -1.18px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat11 {
    animation: phase11 var(--d) var(--ease) calc(var(--d) * -0.32) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase12 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, -50.37px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat12 {
    animation: phase12 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase13 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 15.17px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat13 {
    animation: phase13 var(--d) var(--ease) calc(var(--d) * -0.08) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase14 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 66.76px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat14 {
    animation: phase14 var(--d) var(--ease) calc(var(--d) * -0.16) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase15 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 56.97px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat15 {
    animation: phase15 var(--d) var(--ease) calc(var(--d) * -0.24) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase16 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, -5.2px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat16 {
    animation: phase16 var(--d) var(--ease) calc(var(--d) * -0.32) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase17 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, -42.98px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat17 {
    animation: phase17 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase18 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 12.94px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat18 {
    animation: phase18 var(--d) var(--ease) calc(var(--d) * -0.08) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase19 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 56.97px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat19 {
    animation: phase19 var(--d) var(--ease) calc(var(--d) * -0.16) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase20 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 48.62px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat20 {
    animation: phase20 var(--d) var(--ease) calc(var(--d) * -0.24) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase21 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, -4.43px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat21 {
    animation: phase21 var(--d) var(--ease) calc(var(--d) * -0.32) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase22 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 3.92px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat22 {
    animation: phase22 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase23 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, -1.18px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat23 {
    animation: phase23 var(--d) var(--ease) calc(var(--d) * -0.08) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase24 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, -5.2px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat24 {
    animation: phase24 var(--d) var(--ease) calc(var(--d) * -0.16) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase25 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, -4.43px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat25 {
    animation: phase25 var(--d) var(--ease) calc(var(--d) * -0.24) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase26 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 0.4px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat26 {
    animation: phase26 var(--d) var(--ease) calc(var(--d) * -0.32) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase27 {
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
  .beat27 {
    animation: phase27 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase28 {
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
  .beat28 {
    animation: phase28 var(--d) var(--ease) calc(var(--d) * -0.13) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase29 {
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
  .beat29 {
    animation: phase29 var(--d) var(--ease) calc(var(--d) * -0.26) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase30 {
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
  .beat30 {
    animation: phase30 var(--d) var(--ease) calc(var(--d) * -0.39) infinite both;
    stroke-dasharray: 1;
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="console">
        <div class="band">
          <svg
            width="158"
            height="132"
            viewBox="-82 -68 164 136"
            stroke-linejoin="round"
            stroke-linecap="round"
            overflow="visible"
          >
            <g transform="translate(-60 0)">
              <path d="M0 -47L0 47" stroke="var(--dim)" stroke-width="2" fill="none" />
              <g class="beat2">
                <circle cx="0" cy="0" r="3" fill="var(--ink)" />
              </g>
              <g class="beat3">
                <circle cx="0" cy="31.98" r="3" fill="var(--warm)" />
              </g>
              <g class="beat4">
                <circle cx="0" cy="34.55" r="3" fill="var(--aqua)" />
              </g>
              <g class="beat5">
                <circle cx="0" cy="5.36" r="3" fill="var(--inktext)" />
              </g>
              <g class="beat6">
                <circle cx="0" cy="-28.76" r="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(-30 0)">
              <path d="M0 -47L0 47" stroke="var(--dim)" stroke-width="2" fill="none" />
              <g class="beat7">
                <circle cx="0" cy="31.98" r="3" fill="var(--ink)" />
              </g>
              <g class="beat8">
                <circle cx="0" cy="34.55" r="3" fill="var(--warm)" />
              </g>
              <g class="beat9">
                <circle cx="0" cy="5.36" r="3" fill="var(--aqua)" />
              </g>
              <g class="beat10">
                <circle cx="0" cy="-28.76" r="3" fill="var(--inktext)" />
              </g>
              <g class="beat11">
                <circle cx="0" cy="-36.44" r="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(0 0)">
              <path d="M0 -47L0 47" stroke="var(--dim)" stroke-width="2" fill="none" />
              <g class="beat12">
                <circle cx="0" cy="34.55" r="3" fill="var(--ink)" />
              </g>
              <g class="beat13">
                <circle cx="0" cy="5.36" r="3" fill="var(--warm)" />
              </g>
              <g class="beat14">
                <circle cx="0" cy="-28.76" r="3" fill="var(--aqua)" />
              </g>
              <g class="beat15">
                <circle cx="0" cy="-36.44" r="3" fill="var(--inktext)" />
              </g>
              <g class="beat16">
                <circle cx="0" cy="-10.62" r="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(30 0)">
              <path d="M0 -47L0 47" stroke="var(--dim)" stroke-width="2" fill="none" />
              <g class="beat17">
                <circle cx="0" cy="5.36" r="3" fill="var(--ink)" />
              </g>
              <g class="beat18">
                <circle cx="0" cy="-28.76" r="3" fill="var(--warm)" />
              </g>
              <g class="beat19">
                <circle cx="0" cy="-36.44" r="3" fill="var(--aqua)" />
              </g>
              <g class="beat20">
                <circle cx="0" cy="-10.62" r="3" fill="var(--inktext)" />
              </g>
              <g class="beat21">
                <circle cx="0" cy="24.97" r="3" fill="var(--ink)" />
              </g>
            </g>
            <g transform="translate(60 0)">
              <path d="M0 -47L0 47" stroke="var(--dim)" stroke-width="2" fill="none" />
              <g class="beat22">
                <circle cx="0" cy="-28.76" r="3" fill="var(--ink)" />
              </g>
              <g class="beat23">
                <circle cx="0" cy="-36.44" r="3" fill="var(--warm)" />
              </g>
              <g class="beat24">
                <circle cx="0" cy="-10.62" r="3" fill="var(--aqua)" />
              </g>
              <g class="beat25">
                <circle cx="0" cy="24.97" r="3" fill="var(--inktext)" />
              </g>
              <g class="beat26">
                <circle cx="0" cy="37.6" r="3" fill="var(--ink)" />
              </g>
            </g>
            <path
              class="beat27"
              d="M-60 0L-30 31.98L0 34.55L30 5.36L60 -28.76"
              stroke="var(--ink)"
              stroke-width="1.3"
              fill="none"
              pathLength="1"
            />
            <path
              class="beat28"
              d="M-60 31.98L-30 34.55L0 5.36L30 -28.76L60 -36.44"
              stroke="var(--warm)"
              stroke-width="1.3"
              fill="none"
              pathLength="1"
            />
            <path
              class="beat29"
              d="M-60 34.55L-30 5.36L0 -28.76L30 -36.44L60 -10.62"
              stroke="var(--aqua)"
              stroke-width="1.3"
              fill="none"
              pathLength="1"
            />
            <path
              class="beat30"
              d="M-60 5.36L-30 -28.76L0 -36.44L30 -10.62L60 24.97"
              stroke="var(--inktext)"
              stroke-width="1.3"
              fill="none"
              pathLength="1"
            />
          </svg>
          <div class="band">
            <div class="bay">
              <div class="node seal ">
                <Icon name="list" size={21} />
              </div>
              <div class="node copy beat1">Axis</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
