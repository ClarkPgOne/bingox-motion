import { Icon, Tag } from '@bingox/ui'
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
  .beat1 {
    animation: phase1 var(--d) var(--ease) calc(var(--d) * -0.03) infinite both;
  }
  @keyframes phase2 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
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
      transform: translate(28px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(28px, 0px) rotate(0deg) scale(1, 1);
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
    33.33% {
      transform: translate(28px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(28px, 0px) rotate(0deg) scale(1, 1);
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
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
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
  .beat6 {
    animation: phase6 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    stroke-dasharray: 1;
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="console">
        <div class="band">
          <svg
            width="152"
            height="132"
            viewBox="-82 -68 164 136"
            stroke-linejoin="round"
            stroke-linecap="round"
            overflow="visible"
          >
            <g transform="translate(-12 0)">
              <g transform="translate(0 -39)">
                <g class="beat2">
                  <rect x="-60" y="-10.5" width="120" height="21" rx="5" fill="var(--bx-low)" />
                  <circle cx="-50" cy="0" r="5" fill="var(--ink)" />
                  <rect x="-39" y="-5" width="31.2" height="4" rx="2" fill="var(--fg)" />
                  <rect x="-39" y="3" width="37.2" height="3" rx="2" fill="var(--dim)" />
                </g>
              </g>
              <g transform="translate(0 -13)">
                <g class="beat3">
                  <rect x="-60" y="-10.5" width="120" height="21" rx="5" fill="var(--soft)" />
                  <circle cx="-50" cy="0" r="5" fill="var(--warm)" />
                  <rect x="-39" y="-5" width="40.8" height="4" rx="2" fill="var(--fg)" />
                  <rect x="-39" y="3" width="37.2" height="3" rx="2" fill="var(--dim)" />
                </g>
              </g>
              <g transform="translate(0 13)">
                <g class="beat4">
                  <rect x="-60" y="-10.5" width="120" height="21" rx="5" fill="var(--bx-low)" />
                  <circle cx="-50" cy="0" r="5" fill="var(--aqua)" />
                  <rect x="-39" y="-5" width="50.4" height="4" rx="2" fill="var(--fg)" />
                  <rect x="-39" y="3" width="37.2" height="3" rx="2" fill="var(--dim)" />
                </g>
              </g>
              <g transform="translate(0 39)">
                <g class="beat5">
                  <rect x="-60" y="-10.5" width="120" height="21" rx="5" fill="var(--bx-low)" />
                  <circle cx="-50" cy="0" r="5" fill="var(--inktext)" />
                  <rect x="-39" y="-5" width="31.2" height="4" rx="2" fill="var(--fg)" />
                  <rect x="-39" y="3" width="37.2" height="3" rx="2" fill="var(--dim)" />
                </g>
              </g>
            </g>
            <path
              class="beat6"
              d="M-61 -39V13H-48M-61 -13H-48"
              stroke="var(--inktext)"
              stroke-width="3"
              fill="none"
              pathLength="1"
            />
          </svg>
          <div class="band">
            <div class="bay">
              <div class="node seal ">
                <Icon name="list" size={21} />
              </div>
              <div class="node  beat1">
                <Tag tone="primary" dot>
                  Subtask
                </Tag>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
