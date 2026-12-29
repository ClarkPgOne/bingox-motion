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
      transform: translate(0px, 0px) rotate(0deg) scale(0.04, 1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.04, 1);
    }
  }
  .beat1 {
    animation: phase1 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: left;
  }
  @keyframes phase2 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.04, 1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.04, 1);
    }
  }
  .beat2 {
    animation: phase2 var(--d) var(--ease) calc(var(--d) * -0.16) infinite both;
    transform-box: fill-box;
    transform-origin: left;
  }
  @keyframes phase3 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.04, 1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.04, 1);
    }
  }
  .beat3 {
    animation: phase3 var(--d) var(--ease) calc(var(--d) * -0.32) infinite both;
    transform-box: fill-box;
    transform-origin: left;
  }
  @keyframes phase4 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(33px, 0px) rotate(0deg) scale(1, 1);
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
  .beat5 {
    animation: phase5 var(--d) var(--ease) calc(var(--d) * -0.03) infinite both;
  }
  @keyframes phase6 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(-6px, 6px) rotate(0deg) scale(0.6, 0.6);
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
      transform: perspective(270px) rotateY(0deg);
    }
    50% {
      transform: perspective(270px) rotateY(-85deg);
    }
    100% {
      transform: perspective(270px) rotateY(0deg);
    }
  }
  .beat7 {
    animation: phase7 var(--d) var(--ease) calc(var(--d) * -0.06) infinite both;
  }
  @keyframes phase8 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.04, 1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.04, 1);
    }
  }
  .beat8 {
    animation: phase8 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: left;
  }
  @keyframes phase9 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.04, 1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.04, 1);
    }
  }
  .beat9 {
    animation: phase9 var(--d) var(--ease) calc(var(--d) * -0.16) infinite both;
    transform-box: fill-box;
    transform-origin: left;
  }
  @keyframes phase10 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.04, 1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.04, 1);
    }
  }
  .beat10 {
    animation: phase10 var(--d) var(--ease) calc(var(--d) * -0.32) infinite both;
    transform-box: fill-box;
    transform-origin: left;
  }
  @keyframes phase11 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(33px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat11 {
    animation: phase11 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase12 {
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
  .beat12 {
    animation: phase12 var(--d) var(--ease) calc(var(--d) * -0.08) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="console">
        <div class="band">
          <div class="node seal ">
            <Icon name="edit" size={21} />
          </div>
          <div class="node  beat5">
            <svg
              width="100"
              height="56"
              viewBox="-50 -28 100 56"
              stroke-linecap="round"
              stroke-linejoin="round"
              overflow="visible"
            >
              <g class="beat1">
                <rect x="-40" y="-18" width="63" height="6" rx="3" fill="var(--border)" />
              </g>
              <g class="beat2">
                <rect x="-40" y="-4" width="80" height="6" rx="3" fill="var(--ink)" />
              </g>
              <g class="beat3">
                <rect x="-40" y="10" width="43" height="6" rx="3" fill="var(--border)" />
              </g>
              <g class="beat4">
                <rect x="4" y="6" width="2" height="13" rx="3" fill="var(--warm)" />
              </g>
            </svg>
          </div>
        </div>
        <div class="band">
          <div class="node  beat7">
            <svg
              width="100"
              height="56"
              viewBox="-50 -28 100 56"
              stroke-linecap="round"
              stroke-linejoin="round"
              overflow="visible"
            >
              <rect x="-39" y="-22" width="78" height="44" rx="3" fill="var(--soft)" />
              <path
                d="M-37 16L-18 -6L-7 4L13 -15L38 17Z"
                stroke="var(--inktext)"
                stroke-width="1"
                fill="var(--ink)"
              />
              <circle cx="-26" cy="-13" r="4" fill="var(--warm)" />
              <g class="beat6">
                <path
                  d="M-32 -9V-20H-17M19 20H32V6M-32 9V20H-17M19 -20H32V-6"
                  stroke="var(--fg)"
                  stroke-width="3"
                  fill="none"
                />
              </g>
            </svg>
          </div>
          <div class="node  beat12">
            <svg
              width="100"
              height="56"
              viewBox="-50 -28 100 56"
              stroke-linecap="round"
              stroke-linejoin="round"
              overflow="visible"
            >
              <g class="beat8">
                <rect x="-40" y="-18" width="63" height="6" rx="3" fill="var(--border)" />
              </g>
              <g class="beat9">
                <rect x="-40" y="-4" width="80" height="6" rx="3" fill="var(--ink)" />
              </g>
              <g class="beat10">
                <rect x="-40" y="10" width="43" height="6" rx="3" fill="var(--border)" />
              </g>
              <g class="beat11">
                <rect x="4" y="6" width="2" height="13" rx="3" fill="var(--warm)" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
