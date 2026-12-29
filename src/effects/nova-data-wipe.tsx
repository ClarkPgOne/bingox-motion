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
    border-left: 5px solid var(--ink);
    box-shadow: 0 9px 22px #0203262a;
    border-radius: 6px 16px 16px 6px;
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
      transform: translate(0px, 41px) rotate(0deg) scale(1, 1);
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
      filter: blur(4px);
      opacity: 0.2;
    }
    33.33% {
      filter: none;
      opacity: 1;
    }
    66.67% {
      filter: none;
      opacity: 1;
    }
    100% {
      filter: blur(4px);
      opacity: 0.2;
    }
  }
  .beat2 {
    animation: phase2 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
  @keyframes phase3 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(39px, 0px) rotate(90deg) scale(1, 1);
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
      transform: translate(-28.76px, 12.83px) rotate(102deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat4 {
    animation: phase4 var(--d) var(--ease) calc(var(--d) * -0.02) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase5 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(3.41px, -18.93px) rotate(114deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat5 {
    animation: phase5 var(--d) var(--ease) calc(var(--d) * -0.05) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase6 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(23.73px, 15.08px) rotate(126deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat6 {
    animation: phase6 var(--d) var(--ease) calc(var(--d) * -0.07) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase7 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(-38.4px, -3.31px) rotate(138deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat7 {
    animation: phase7 var(--d) var(--ease) calc(var(--d) * -0.09) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase8 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(32.91px, -10.19px) rotate(150deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat8 {
    animation: phase8 var(--d) var(--ease) calc(var(--d) * -0.11) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase9 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(-10.13px, 18.35px) rotate(162deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat9 {
    animation: phase9 var(--d) var(--ease) calc(var(--d) * -0.14) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase10 {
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
  .beat10 {
    animation: phase10 var(--d) var(--ease) calc(var(--d) * -0.08) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="console">
        <div class="band">
          <div class="node  beat2">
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
              <g class="beat1">
                <rect x="-45" y="-21" width="90" height="3" rx="3" fill="var(--warm)" />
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
              <g class="beat3">
                <path d="M-6 -7L0 8L7 -3Z" stroke="var(--paper)" stroke-width="1" fill="var(--ink)" />
              </g>
              <g class="beat4">
                <path d="M-6 -7L0 8L7 -3Z" stroke="var(--paper)" stroke-width="1" fill="var(--warm)" />
              </g>
              <g class="beat5">
                <path d="M-6 -7L0 8L7 -3Z" stroke="var(--paper)" stroke-width="1" fill="var(--aqua)" />
              </g>
              <g class="beat6">
                <path d="M-6 -7L0 8L7 -3Z" stroke="var(--paper)" stroke-width="1" fill="var(--ink)" />
              </g>
              <g class="beat7">
                <path d="M-6 -7L0 8L7 -3Z" stroke="var(--paper)" stroke-width="1" fill="var(--warm)" />
              </g>
              <g class="beat8">
                <path d="M-6 -7L0 8L7 -3Z" stroke="var(--paper)" stroke-width="1" fill="var(--aqua)" />
              </g>
              <g class="beat9">
                <path d="M-6 -7L0 8L7 -3Z" stroke="var(--paper)" stroke-width="1" fill="var(--ink)" />
              </g>
            </svg>
          </div>
        </div>
        <div class="band">
          <div class="node seal ">
            <Icon name="eye" size={21} />
          </div>
          <div class="node  beat10">
            <Tag tone="primary" dot>
              Erased
            </Tag>
          </div>
        </div>
      </div>
    </section>
  )
}
