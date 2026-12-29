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
    box-shadow:
      0 0 0 1px var(--border),
      0 7px 0 -2px var(--soft),
      0 13px 0 -4px var(--ink),
      0 19px 25px #12002826;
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
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 19px) rotate(0deg) scale(1, -1);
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
  .beat3 {
    animation: phase3 var(--d) var(--ease) calc(var(--d) * -0.03) infinite both;
  }
  @keyframes phase4 {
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
  .beat4 {
    animation: phase4 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase5 {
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
  .beat5 {
    animation: phase5 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" data-scrub="x" ref={prepareUI}>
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
              <rect x="-45" y="-2" width="90" height="4" rx="3" fill="var(--border)" />
              <g class="beat1">
                <path d="M-39 0Q0 -39 39 0" stroke="var(--inktext)" stroke-width="4" fill="none" />
              </g>
              <g class="beat2">
                <circle cx="0" cy="-19" r="6" fill="var(--warm)" />
              </g>
            </svg>
          </div>
          <div class="node seal beat3">
            <Icon name="plus" size={21} />
          </div>
        </div>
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
              <g class="beat4">
                <circle cx="-17" cy="-16" r="5" fill="var(--warm)" />
              </g>
              <g class="beat5">
                <circle cx="0" cy="0" r="7" fill="var(--ink)" />
              </g>
            </svg>
          </div>
          <div class="node keycap ">Joint A</div>
        </div>
      </div>
    </section>
  )
}
