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
      transform: translate(0px, 0px) rotate(0deg) scale(0.05, 1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.05, 1);
    }
  }
  .beat1 {
    animation: phase1 var(--d) var(--ease) calc(var(--d) * -0.32) infinite both;
    transform-box: fill-box;
    transform-origin: left;
  }
  @keyframes phase2 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(60px, -15px) rotate(11deg) scale(1, 1);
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
    animation: phase3 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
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
    animation: phase4 var(--d) var(--ease) calc(var(--d) * -0.04) infinite both;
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
    animation: phase5 var(--d) var(--ease) calc(var(--d) * -0.15) infinite both;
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
    animation: phase6 var(--d) var(--ease) calc(var(--d) * -0.33) infinite both;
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
    animation: phase7 var(--d) var(--ease) calc(var(--d) * -0.59) infinite both;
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
    animation: phase8 var(--d) var(--ease) calc(var(--d) * -0.92) infinite both;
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
    animation: phase9 var(--d) var(--ease) calc(var(--d) * -1.33) infinite both;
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
    animation: phase10 var(--d) var(--ease) calc(var(--d) * -1.81) infinite both;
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
    animation: phase11 var(--d) var(--ease) calc(var(--d) * -2.37) infinite both;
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
    animation: phase12 var(--d) var(--ease) calc(var(--d) * -3) infinite both;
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
    animation: phase13 var(--d) var(--ease) calc(var(--d) * -3.7) infinite both;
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
    animation: phase14 var(--d) var(--ease) calc(var(--d) * -4.48) infinite both;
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
    animation: phase15 var(--d) var(--ease) calc(var(--d) * -5.33) infinite both;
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
    animation: phase16 var(--d) var(--ease) calc(var(--d) * -6.25) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase17 {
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
  .beat17 {
    animation: phase17 var(--d) var(--ease) calc(var(--d) * -7.25) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase18 {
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
  .beat18 {
    animation: phase18 var(--d) var(--ease) calc(var(--d) * -0.08) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" data-scrub="x" ref={prepareUI}>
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
              <rect x="-40" y="-15" width="80" height="30" rx="7" fill="var(--border)" />
              <g class="beat1">
                <rect x="-38" y="-13" width="76" height="26" rx="6" fill="var(--ink)" />
              </g>
              <g class="beat2">
                <g transform="translate(-32 11)">
                  <path
                    d="M-3 8L-3 -7Q0 -11 2 -7L2 -1Q10 -3 11 3L10 10Q4 16 -3 11L-9 3Q-9 0 -6 1Z"
                    stroke="var(--fg)"
                    stroke-width="1.4"
                    fill="var(--paper)"
                  />
                </g>
              </g>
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
              <g transform="translate(-42 0)">
                <g class="beat3">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(-36 0)">
                <g class="beat4">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--warm)" />
                </g>
              </g>
              <g transform="translate(-30 0)">
                <g class="beat5">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(-24 0)">
                <g class="beat6">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(-18 0)">
                <g class="beat7">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--warm)" />
                </g>
              </g>
              <g transform="translate(-12 0)">
                <g class="beat8">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(-6 0)">
                <g class="beat9">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(0 0)">
                <g class="beat10">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--warm)" />
                </g>
              </g>
              <g transform="translate(6 0)">
                <g class="beat11">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(12 0)">
                <g class="beat12">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(18 0)">
                <g class="beat13">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--warm)" />
                </g>
              </g>
              <g transform="translate(24 0)">
                <g class="beat14">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(30 0)">
                <g class="beat15">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(36 0)">
                <g class="beat16">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--warm)" />
                </g>
              </g>
              <g transform="translate(42 0)">
                <g class="beat17">
                  <rect x="-2" y="-22" width="4" height="44" rx="3" fill="var(--ink)" />
                </g>
              </g>
            </svg>
          </div>
        </div>
        <div class="band">
          <div class="node seal ">
            <Icon name="settings" size={21} />
          </div>
          <div class="node digits beat18">8dB</div>
        </div>
      </div>
    </section>
  )
}
