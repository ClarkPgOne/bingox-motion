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
    50% {
      transform: translate(34px, 32px) rotate(0deg) scale(1, 1);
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
  .beat2 {
    animation: phase2 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase3 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    20% {
      transform: translate(-4px, 0px) rotate(-14deg) scale(1, 1);
    }
    40% {
      transform: translate(3px, 0px) rotate(9deg) scale(1, 1);
    }
    60% {
      transform: translate(-2px, 0px) rotate(-8deg) scale(1, 1);
    }
    80% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat3 {
    animation: phase3 var(--d) var(--ease) calc(var(--d) * -0.03) infinite both;
  }
  @keyframes phase4 {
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
  .beat4 {
    animation: phase4 var(--d) var(--ease) calc(var(--d) * -0.06) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="console">
        <div class="band">
          <div class="node  ">
            <svg
              width="68"
              height="56"
              viewBox="-34 -28 68 56"
              stroke-linecap="round"
              stroke-linejoin="round"
              overflow="visible"
            >
              <circle cx="0" cy="0" r="21" fill="none" stroke="var(--ink)" stroke-width="3" />
              <circle cx="0" cy="0" r="13" fill="none" stroke="var(--border)" stroke-width="3" />
              <g class="beat1">
                <circle cx="-17" cy="-16" r="5" fill="var(--warm)" />
              </g>
              <g class="beat2">
                <circle cx="0" cy="0" r="7" fill="var(--ink)" />
              </g>
            </svg>
          </div>
          <div class="node seal beat3">
            <Icon name="bell" size={21} />
          </div>
        </div>
        <div class="band">
          <div class="node keycap beat4">Outside</div>
          <div class="node seal ">
            <Icon name="info" size={21} />
          </div>
        </div>
      </div>
    </section>
  )
}
