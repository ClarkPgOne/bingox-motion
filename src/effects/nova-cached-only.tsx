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
  .beat2 {
    animation: phase2 var(--d) var(--ease) calc(var(--d) * -0.03) infinite both;
  }
  @keyframes phase3 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(-12px, 0px) rotate(-12deg) scale(1, 1);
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
      transform: translate(-5px, 0px) rotate(-6deg) scale(1, 1);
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
      transform: translate(2px, 0px) rotate(0deg) scale(1, 1);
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
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(9px, 0px) rotate(6deg) scale(1, 1);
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
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(16px, 0px) rotate(12deg) scale(1, 1);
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
    33.33% {
      transform: translate(0px, -6px) rotate(45deg) scale(0.8, 0.8);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat8 {
    animation: phase8 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase9 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    33.33% {
      transform: translate(0px, -6px) rotate(45deg) scale(0.8, 0.8);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat9 {
    animation: phase9 var(--d) var(--ease) calc(var(--d) * 0.12) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase10 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    33.33% {
      transform: translate(0px, -6px) rotate(45deg) scale(0.8, 0.8);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat10 {
    animation: phase10 var(--d) var(--ease) calc(var(--d) * 0.24) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase11 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    33.33% {
      transform: translate(0px, -6px) rotate(45deg) scale(0.8, 0.8);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat11 {
    animation: phase11 var(--d) var(--ease) calc(var(--d) * 0.36) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase12 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    33.33% {
      transform: translate(0px, -6px) rotate(45deg) scale(0.8, 0.8);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat12 {
    animation: phase12 var(--d) var(--ease) calc(var(--d) * 0.48) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="console">
        <div class="band">
          <div class="bay">
            <div class="node seal beat1">
              <Icon name="folder" size={21} />
            </div>
            <div class="node  beat2">
              <Tag tone="primary" dot>
                Local
              </Tag>
            </div>
          </div>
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
                <g class="beat3">
                  <rect x="-31" y="-17" width="41" height="28" rx="4" fill="var(--ink)" />
                  <path d="M-26 -8L0 -8" stroke="var(--paper)" stroke-width="2" fill="none" />
                </g>
                <g class="beat4">
                  <rect x="-25" y="-15" width="41" height="28" rx="4" fill="var(--warm)" />
                  <path d="M-20 -6L6 -6" stroke="var(--paper)" stroke-width="2" fill="none" />
                </g>
                <g class="beat5">
                  <rect x="-19" y="-13" width="41" height="28" rx="4" fill="var(--aqua)" />
                  <path d="M-14 -4L12 -4" stroke="var(--paper)" stroke-width="2" fill="none" />
                </g>
                <g class="beat6">
                  <rect x="-13" y="-11" width="41" height="28" rx="4" fill="var(--ink)" />
                  <path d="M-8 -2L18 -2" stroke="var(--paper)" stroke-width="2" fill="none" />
                </g>
                <g class="beat7">
                  <rect x="-7" y="-9" width="41" height="28" rx="4" fill="var(--warm)" />
                  <path d="M-2 0L24 0" stroke="var(--paper)" stroke-width="2" fill="none" />
                </g>
              </svg>
            </div>
            <div class="node  ">
              <svg
                width="100"
                height="34"
                viewBox="-50 -17 100 34"
                stroke-linecap="round"
                stroke-linejoin="round"
                overflow="visible"
              >
                <rect x="-45" y="-2" width="90" height="4" rx="3" fill="var(--border)" />
                <g transform="translate(-38 0)">
                  <g class="beat8">
                    <rect x="-7" y="-7" width="14" height="14" rx="3" fill="var(--ink)" />
                  </g>
                </g>
                <g transform="translate(-19 0)">
                  <g class="beat9">
                    <rect x="-7" y="-7" width="14" height="14" rx="3" fill="var(--ink)" />
                  </g>
                </g>
                <g transform="translate(0 0)">
                  <g class="beat10">
                    <rect x="-7" y="-7" width="14" height="14" rx="3" fill="var(--warm)" />
                  </g>
                </g>
                <g transform="translate(19 0)">
                  <g class="beat11">
                    <rect x="-7" y="-7" width="14" height="14" rx="3" fill="var(--ink)" />
                  </g>
                </g>
                <g transform="translate(38 0)">
                  <g class="beat12">
                    <rect x="-7" y="-7" width="14" height="14" rx="3" fill="var(--ink)" />
                  </g>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
