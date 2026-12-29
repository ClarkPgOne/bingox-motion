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
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(-11px, -7px) rotate(0deg) scale(1, 1);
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
      transform: translate(11px, -7px) rotate(0deg) scale(1, 1);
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
      transform: translate(-11px, 7px) rotate(0deg) scale(1, 1);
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
      transform: translate(11px, 7px) rotate(0deg) scale(1, 1);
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
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.16, 0.16);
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
      transform: translate(84px, 0px) rotate(0deg) scale(1, 1);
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
      transform: translate(0px, 41px) rotate(0deg) scale(1, 1);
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
  .beat8 {
    animation: phase8 var(--d) var(--ease) calc(var(--d) * -0.08) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="console">
        <div class="band">
          <div class="bay">
            <div class="node seal ">
              <Icon name="user" size={21} />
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
                <g class="beat1">
                  <path d="M-14 -17h-12v10" stroke="var(--ink)" stroke-width="3" fill="none" />
                </g>
                <g class="beat2">
                  <path d="M14 -17h12v10" stroke="var(--ink)" stroke-width="3" fill="none" />
                </g>
                <g class="beat3">
                  <path d="M-14 17h-12v-10" stroke="var(--ink)" stroke-width="3" fill="none" />
                </g>
                <g class="beat4">
                  <path d="M14 17h12v-10" stroke="var(--ink)" stroke-width="3" fill="none" />
                </g>
                <g class="beat5">
                  <circle cx="0" cy="0" r="10" fill="var(--warm)" />
                </g>
                <g class="beat6">
                  <circle cx="-42" cy="0" r="2" fill="var(--fg)" />
                </g>
              </svg>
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
                <rect x="-40" y="-16" width="1" height="32" rx="0" fill="var(--ink)" />
                <rect x="-37" y="-16" width="2" height="32" rx="0" fill="var(--fg)" />
                <rect x="-34" y="-16" width="3" height="32" rx="0" fill="var(--fg)" />
                <rect x="-31" y="-16" width="1" height="32" rx="0" fill="var(--fg)" />
                <rect x="-28" y="-16" width="2" height="32" rx="0" fill="var(--fg)" />
                <rect x="-25" y="-16" width="3" height="32" rx="0" fill="var(--ink)" />
                <rect x="-22" y="-16" width="1" height="32" rx="0" fill="var(--fg)" />
                <rect x="-19" y="-16" width="2" height="32" rx="0" fill="var(--fg)" />
                <rect x="-16" y="-16" width="3" height="32" rx="0" fill="var(--fg)" />
                <rect x="-13" y="-16" width="1" height="32" rx="0" fill="var(--fg)" />
                <rect x="-10" y="-16" width="2" height="32" rx="0" fill="var(--ink)" />
                <rect x="-7" y="-16" width="3" height="32" rx="0" fill="var(--fg)" />
                <rect x="-4" y="-16" width="1" height="32" rx="0" fill="var(--fg)" />
                <rect x="-1" y="-16" width="2" height="32" rx="0" fill="var(--fg)" />
                <rect x="2" y="-16" width="3" height="32" rx="0" fill="var(--fg)" />
                <rect x="5" y="-16" width="1" height="32" rx="0" fill="var(--ink)" />
                <rect x="8" y="-16" width="2" height="32" rx="0" fill="var(--fg)" />
                <rect x="11" y="-16" width="3" height="32" rx="0" fill="var(--fg)" />
                <rect x="14" y="-16" width="1" height="32" rx="0" fill="var(--fg)" />
                <rect x="17" y="-16" width="2" height="32" rx="0" fill="var(--fg)" />
                <rect x="20" y="-16" width="3" height="32" rx="0" fill="var(--ink)" />
                <rect x="23" y="-16" width="1" height="32" rx="0" fill="var(--fg)" />
                <rect x="26" y="-16" width="2" height="32" rx="0" fill="var(--fg)" />
                <rect x="29" y="-16" width="3" height="32" rx="0" fill="var(--fg)" />
                <rect x="32" y="-16" width="1" height="32" rx="0" fill="var(--fg)" />
                <rect x="35" y="-16" width="2" height="32" rx="0" fill="var(--ink)" />
                <rect x="38" y="-16" width="3" height="32" rx="0" fill="var(--fg)" />
                <g class="beat7">
                  <rect x="-45" y="-21" width="90" height="3" rx="3" fill="var(--warm)" />
                </g>
              </svg>
            </div>
            <div class="node field beat8">
              <span>ID 124</span>
              <i />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
