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
      transform: translate(0px, 0px) rotate(110deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat1 {
    animation: phase1 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: left;
  }
  @keyframes phase2 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 0px) rotate(-110deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat2 {
    animation: phase2 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: right;
  }
  @keyframes phase3 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, -13px) rotate(0deg) scale(1, 1);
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
  .beat4 {
    animation: phase4 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
  @keyframes phase5 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 0px) rotate(-54deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat5 {
    animation: phase5 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase6 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 0px) rotate(-27deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat6 {
    animation: phase6 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase7 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat7 {
    animation: phase7 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase8 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 0px) rotate(27deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat8 {
    animation: phase8 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase9 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 0px) rotate(54deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat9 {
    animation: phase9 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase10 {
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
  .beat10 {
    animation: phase10 var(--d) var(--ease) calc(var(--d) * -0.03) infinite both;
  }
  @keyframes phase11 {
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
  .beat11 {
    animation: phase11 var(--d) var(--ease) calc(var(--d) * -0.06) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" data-scrub="y" ref={prepareUI}>
      <div class="console">
        <div class="band">
          <div class="node  beat4">
            <svg
              width="64"
              height="56"
              viewBox="-32 -28 64 56"
              stroke-linecap="round"
              stroke-linejoin="round"
              overflow="visible"
            >
              <rect x="-22" y="-2" width="44" height="24" rx="3" fill="var(--ink)" />
              <g class="beat1">
                <rect x="-22" y="-6" width="22" height="5" rx="3" fill="var(--inktext)" />
              </g>
              <g class="beat2">
                <rect x="0" y="-6" width="22" height="5" rx="3" fill="var(--inktext)" />
              </g>
              <g class="beat3">
                <circle cx="0" cy="-7" r="6" fill="var(--warm)" />
              </g>
            </svg>
          </div>
          <div class="node  beat10">
            <svg
              width="100"
              height="56"
              viewBox="-50 -28 100 56"
              stroke-linecap="round"
              stroke-linejoin="round"
              overflow="visible"
            >
              <g class="beat5">
                <rect x="-12" y="-20" width="24" height="40" rx="4" fill="var(--ink)" />
                <path d="M-7 -13L7 -13" stroke="var(--paper)" stroke-width="2" fill="none" />
              </g>
              <g class="beat6">
                <rect x="-12" y="-20" width="24" height="40" rx="4" fill="var(--warm)" />
                <path d="M-7 -13L7 -13" stroke="var(--paper)" stroke-width="2" fill="none" />
              </g>
              <g class="beat7">
                <rect x="-12" y="-20" width="24" height="40" rx="4" fill="var(--aqua)" />
                <path d="M-7 -13L7 -13" stroke="var(--paper)" stroke-width="2" fill="none" />
              </g>
              <g class="beat8">
                <rect x="-12" y="-20" width="24" height="40" rx="4" fill="var(--inktext)" />
                <path d="M-7 -13L7 -13" stroke="var(--paper)" stroke-width="2" fill="none" />
              </g>
              <g class="beat9">
                <rect x="-12" y="-20" width="24" height="40" rx="4" fill="var(--ink)" />
                <path d="M-7 -13L7 -13" stroke="var(--paper)" stroke-width="2" fill="none" />
              </g>
            </svg>
          </div>
        </div>
        <div class="band">
          <div class="node  beat11">
            <Tag tone="primary" dot>
              Card 7
            </Tag>
          </div>
          <div class="node seal ">
            <Icon name="star" size={21} />
          </div>
        </div>
      </div>
    </section>
  )
}
