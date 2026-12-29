import { Tag } from '@bingox/ui'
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
    background: linear-gradient(152deg, var(--paper) 55%, var(--soft));
    border: 1px solid var(--border);
    box-shadow: 0 10px 27px #12123326;
    border-radius: 22px 22px 5px 22px;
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
  .beat1 {
    animation: phase1 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase2 {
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
      transform: translate(-11px, -7px) rotate(0deg) scale(1, 1);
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
      transform: translate(11px, -7px) rotate(0deg) scale(1, 1);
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
      transform: translate(-11px, 7px) rotate(0deg) scale(1, 1);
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
      transform: translate(11px, 7px) rotate(0deg) scale(1, 1);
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
  .beat7 {
    animation: phase7 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase8 {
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
  .beat8 {
    animation: phase8 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase9 {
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
  .beat9 {
    animation: phase9 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase10 {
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
  .beat10 {
    animation: phase10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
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
    animation: phase11 var(--d) var(--ease) calc(var(--d) * -0.08) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" data-scrub="y" ref={prepareUI}>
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
              <circle cx="0" cy="0" r="18" fill="none" stroke="var(--border)" stroke-width="4" />
              <g class="beat1">
                <circle cx="0" cy="0" r="7" fill="var(--warm)" />
              </g>
              <g class="beat2">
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
                <path d="M-14 -17h-12v10" stroke="var(--ink)" stroke-width="3" fill="none" />
              </g>
              <g class="beat4">
                <path d="M14 -17h12v10" stroke="var(--ink)" stroke-width="3" fill="none" />
              </g>
              <g class="beat5">
                <path d="M-14 17h-12v-10" stroke="var(--ink)" stroke-width="3" fill="none" />
              </g>
              <g class="beat6">
                <path d="M14 17h12v-10" stroke="var(--ink)" stroke-width="3" fill="none" />
              </g>
              <g class="beat7">
                <circle cx="0" cy="0" r="10" fill="var(--warm)" />
              </g>
              <g class="beat8">
                <circle cx="-42" cy="0" r="2" fill="var(--fg)" />
              </g>
            </svg>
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
              <g class="beat9">
                <circle cx="-17" cy="-16" r="5" fill="var(--warm)" />
              </g>
              <g class="beat10">
                <circle cx="0" cy="0" r="7" fill="var(--ink)" />
              </g>
            </svg>
          </div>
          <div class="node  beat11">
            <Tag tone="primary" dot>
              Locked
            </Tag>
          </div>
        </div>
      </div>
    </section>
  )
}
