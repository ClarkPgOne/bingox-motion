import { Icon } from '@bingox/ui'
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
    100% {
      transform: translate(0px, 0px) rotate(360deg) scale(1, 1);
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
      transform: translate(0px, 0px) rotate(135deg) scale(1, 1);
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
      opacity: 0.1;
      transform: translateY(-16px);
    }
    25% {
      opacity: 1;
      transform: translateY(4px);
    }
    50% {
      opacity: 1;
      transform: none;
    }
    75% {
      opacity: 1;
      transform: none;
    }
    100% {
      opacity: 0.1;
      transform: translateY(-16px);
    }
  }
  .beat3 {
    animation: phase3 var(--d) var(--ease) calc(var(--d) * -0.03) infinite both;
  }
  @keyframes phase4 {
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
  .beat4 {
    animation: phase4 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: left;
  }
  @keyframes phase5 {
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
  .beat5 {
    animation: phase5 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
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
    animation: phase6 var(--d) var(--ease) calc(var(--d) * -0.08) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="console">
        <div class="band">
          <div class="node  ">
            <svg
              width="64"
              height="56"
              viewBox="-32 -28 64 56"
              stroke-linecap="round"
              stroke-linejoin="round"
              overflow="visible"
            >
              <g class="beat1">
                <path
                  d="M0.02 -20 A20 20 0 1 1 -11.77 16.17"
                  stroke="var(--inktext)"
                  stroke-width="5"
                  fill="none"
                />
                <path
                  d="M-17.14 10.31 A20 20 0 0 1 -9.81 -17.43"
                  stroke="var(--warm)"
                  stroke-width="5"
                  fill="none"
                />
              </g>
              <g class="beat2">
                <rect x="-7" y="-7" width="14" height="14" rx="3" fill="var(--ink)" />
              </g>
            </svg>
          </div>
          <div class="node seal beat3">
            <Icon name="folder" size={21} />
          </div>
        </div>
        <div class="band">
          <div class="node keycap ">ISO</div>
          <div class="node  beat6">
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
              <g class="beat4">
                <rect x="-42" y="-3" width="84" height="6" rx="3" fill="var(--ink)" />
              </g>
              <g class="beat5">
                <circle cx="-40" cy="0" r="6" fill="var(--fg)" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
