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
      transform: translate(-6px, 6px) rotate(0deg) scale(0.6, 0.6);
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
    animation: phase2 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: left;
  }
  @keyframes phase3 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(82px, 0px) rotate(0deg) scale(1, 1);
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
  .beat4 {
    animation: phase4 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase5 {
    0% {
      transform: translate(8px, 8px) rotate(12deg) scale(1, 1);
    }
    33.33% {
      transform: translate(0px, 4px) rotate(-6deg) scale(0.8, 0.8);
    }
    66.67% {
      transform: translate(6px, 16px) rotate(-5deg) scale(1, 1);
    }
    100% {
      transform: translate(8px, 8px) rotate(12deg) scale(1, 1);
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
  .beat6 {
    animation: phase6 var(--d) var(--ease) calc(var(--d) * -0.06) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" data-scrub="y" ref={prepareUI}>
      <div class="console">
        <div class="band">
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
                <rect x="-39" y="-22" width="78" height="44" rx="3" fill="var(--soft)" />
                <path
                  d="M-37 16L-18 -6L-7 4L13 -15L38 17Z"
                  stroke="var(--inktext)"
                  stroke-width="1"
                  fill="var(--ink)"
                />
                <circle cx="-26" cy="-13" r="4" fill="var(--warm)" />
                <g class="beat1">
                  <path
                    d="M-32 -9V-20H-17M19 20H32V6M-32 9V20H-17M19 -20H32V-6"
                    stroke="var(--fg)"
                    stroke-width="3"
                    fill="none"
                  />
                </g>
              </svg>
            </div>
            <div class="node  ">
              <svg
                width="100"
                height="32"
                viewBox="-50 -16 100 32"
                stroke-linecap="round"
                stroke-linejoin="round"
                overflow="visible"
              >
                <rect x="-45" y="-2" width="90" height="4" rx="3" fill="var(--border)" />
                <circle cx="-42" cy="0" r="2" fill="var(--dim)" />
                <circle cx="-30" cy="0" r="2" fill="var(--dim)" />
                <circle cx="-18" cy="0" r="2" fill="var(--dim)" />
                <circle cx="-6" cy="0" r="2" fill="var(--dim)" />
                <circle cx="6" cy="0" r="2" fill="var(--dim)" />
                <circle cx="18" cy="0" r="2" fill="var(--dim)" />
                <circle cx="30" cy="0" r="2" fill="var(--dim)" />
                <circle cx="42" cy="0" r="2" fill="var(--dim)" />
                <g class="beat2">
                  <rect x="-42" y="-3" width="84" height="6" rx="3" fill="var(--ink)" />
                </g>
                <g class="beat3">
                  <circle cx="-40" cy="0" r="6" fill="var(--fg)" />
                </g>
              </svg>
            </div>
          </div>
          <div class="node  beat6">
            <svg
              width="68"
              height="56"
              viewBox="-34 -28 68 56"
              stroke-linecap="round"
              stroke-linejoin="round"
              overflow="visible"
            >
              <circle cx="0" cy="0" r="18" fill="none" stroke="var(--border)" stroke-width="4" />
              <g class="beat4">
                <circle cx="0" cy="0" r="7" fill="var(--warm)" />
              </g>
              <g class="beat5">
                <g transform="translate(0 0)">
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
        </div>
        <div class="band">
          <div class="node seal ">
            <Icon name="eye" size={21} />
          </div>
          <div class="node  ">
            <Tag tone="primary" dot>
              Lens
            </Tag>
          </div>
        </div>
      </div>
    </section>
  )
}
