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
    50% {
      transform: translate(70px, 0px) rotate(0deg) scale(1, 1);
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
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat2 {
    animation: phase2 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase3 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat3 {
    animation: phase3 var(--d) var(--ease) calc(var(--d) * -0.04) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase4 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat4 {
    animation: phase4 var(--d) var(--ease) calc(var(--d) * -0.15) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase5 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat5 {
    animation: phase5 var(--d) var(--ease) calc(var(--d) * -0.33) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase6 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat6 {
    animation: phase6 var(--d) var(--ease) calc(var(--d) * -0.59) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase7 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat7 {
    animation: phase7 var(--d) var(--ease) calc(var(--d) * -0.92) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase8 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat8 {
    animation: phase8 var(--d) var(--ease) calc(var(--d) * -1.33) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase9 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat9 {
    animation: phase9 var(--d) var(--ease) calc(var(--d) * -1.81) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase10 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat10 {
    animation: phase10 var(--d) var(--ease) calc(var(--d) * -2.37) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase11 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat11 {
    animation: phase11 var(--d) var(--ease) calc(var(--d) * -3) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase12 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat12 {
    animation: phase12 var(--d) var(--ease) calc(var(--d) * -3.7) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase13 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat13 {
    animation: phase13 var(--d) var(--ease) calc(var(--d) * -4.48) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase14 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat14 {
    animation: phase14 var(--d) var(--ease) calc(var(--d) * -5.33) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase15 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat15 {
    animation: phase15 var(--d) var(--ease) calc(var(--d) * -6.25) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase16 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.1);
    }
  }
  .beat16 {
    animation: phase16 var(--d) var(--ease) calc(var(--d) * -7.25) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase17 {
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
  .beat17 {
    animation: phase17 var(--d) var(--ease) calc(var(--d) * -0.08) infinite both;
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
              <g transform="translate(-40 0)">
                <rect x="-1" y="-13" width="2" height="20" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(-36 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(-32 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(-28 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(-24 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(-20 0)">
                <rect x="-1" y="-13" width="2" height="20" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(-16 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(-12 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(-8 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(-4 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(0 0)">
                <rect x="-1" y="-13" width="2" height="20" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(4 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(8 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(12 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(16 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(20 0)">
                <rect x="-1" y="-13" width="2" height="20" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(24 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(28 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(32 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(36 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(40 0)">
                <rect x="-1" y="-13" width="2" height="20" rx="1" fill="var(--dim)" />
              </g>
              <g class="beat1">
                <path d="M-35 0L-42 11H-28Z" stroke="var(--warm)" stroke-width="2" fill="var(--warm)" />
                <rect x="-37" y="-17" width="4" height="18" rx="3" fill="var(--ink)" />
              </g>
            </svg>
          </div>
          <div class="node seal ">
            <Icon name="edit" size={21} />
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
              <g transform="translate(-42 0)">
                <g class="beat2">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(-36 0)">
                <g class="beat3">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--warm)" />
                </g>
              </g>
              <g transform="translate(-30 0)">
                <g class="beat4">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(-24 0)">
                <g class="beat5">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(-18 0)">
                <g class="beat6">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--warm)" />
                </g>
              </g>
              <g transform="translate(-12 0)">
                <g class="beat7">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(-6 0)">
                <g class="beat8">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(0 0)">
                <g class="beat9">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--warm)" />
                </g>
              </g>
              <g transform="translate(6 0)">
                <g class="beat10">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(12 0)">
                <g class="beat11">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(18 0)">
                <g class="beat12">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--warm)" />
                </g>
              </g>
              <g transform="translate(24 0)">
                <g class="beat13">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(30 0)">
                <g class="beat14">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(36 0)">
                <g class="beat15">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--warm)" />
                </g>
              </g>
              <g transform="translate(42 0)">
                <g class="beat16">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
            </svg>
          </div>
          <div class="node keycap beat17">Hello</div>
        </div>
      </div>
    </section>
  )
}
