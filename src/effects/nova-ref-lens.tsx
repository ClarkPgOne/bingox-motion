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
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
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
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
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
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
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
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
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
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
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
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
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
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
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
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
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
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat10 {
    animation: phase10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase11 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat11 {
    animation: phase11 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase12 {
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
  .beat12 {
    animation: phase12 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase13 {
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
  .beat13 {
    animation: phase13 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase14 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat14 {
    animation: phase14 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase15 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat15 {
    animation: phase15 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase16 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat16 {
    animation: phase16 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase17 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat17 {
    animation: phase17 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase18 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.82, 0.82);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat18 {
    animation: phase18 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase19 {
    0% {
      transform: translate(-52px, -36px) rotate(0deg) scale(1, 1);
    }
    33.33% {
      transform: translate(17px, 13px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(17px, 13px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(-52px, -36px) rotate(0deg) scale(1, 1);
    }
  }
  .beat19 {
    animation: phase19 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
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
            <g transform="translate(-52.5 -37.5)">
              <g class="beat2">
                <rect x="-15.5" y="-10.5" width="31" height="21" rx="4" fill="var(--border)" />
                <rect x="-5" y="-1.5" width="10" height="3" rx="1.8" fill="var(--fg)" />
              </g>
            </g>
            <g transform="translate(-17.5 -37.5)">
              <g class="beat3">
                <rect x="-15.5" y="-10.5" width="31" height="21" rx="4" fill="var(--border)" />
                <rect x="-8.5" y="-1.5" width="17" height="3" rx="1.8" fill="var(--fg)" />
              </g>
            </g>
            <g transform="translate(17.5 -37.5)">
              <g class="beat4">
                <rect x="-15.5" y="-10.5" width="31" height="21" rx="4" fill="var(--border)" />
                <rect x="-6.5" y="-1.5" width="13" height="3" rx="1.8" fill="var(--fg)" />
              </g>
            </g>
            <g transform="translate(52.5 -37.5)">
              <g class="beat5">
                <rect x="-15.5" y="-10.5" width="31" height="21" rx="4" fill="var(--border)" />
                <rect x="-10" y="-1.5" width="20" height="3" rx="1.8" fill="var(--fg)" />
              </g>
            </g>
            <g transform="translate(-52.5 -12.5)">
              <g class="beat6">
                <rect x="-15.5" y="-10.5" width="31" height="21" rx="4" fill="var(--soft)" />
                <rect x="-8" y="-2.5" width="16" height="5" rx="1.8" fill="var(--fg)" />
              </g>
            </g>
            <g transform="translate(-17.5 -12.5)">
              <g class="beat7">
                <rect x="-15.5" y="-10.5" width="31" height="21" rx="4" fill="var(--soft)" />
                <rect x="-6" y="-2.5" width="12" height="5" rx="1.8" fill="var(--fg)" />
              </g>
            </g>
            <g transform="translate(17.5 -12.5)">
              <g class="beat8">
                <rect x="-15.5" y="-10.5" width="31" height="21" rx="4" fill="var(--soft)" />
                <rect x="-9.5" y="-2.5" width="19" height="5" rx="1.8" fill="var(--fg)" />
              </g>
            </g>
            <g transform="translate(52.5 -12.5)">
              <g class="beat9">
                <rect x="-15.5" y="-10.5" width="31" height="21" rx="4" fill="var(--soft)" />
                <rect x="-7.5" y="-2.5" width="15" height="5" rx="1.8" fill="var(--fg)" />
              </g>
            </g>
            <g transform="translate(-52.5 12.5)">
              <g class="beat10">
                <rect x="-15.5" y="-10.5" width="31" height="21" rx="4" fill="var(--soft)" />
                <rect x="-5.5" y="-2.5" width="11" height="5" rx="1.8" fill="var(--fg)" />
              </g>
            </g>
            <g transform="translate(-17.5 12.5)">
              <g class="beat11">
                <rect x="-15.5" y="-10.5" width="31" height="21" rx="4" fill="var(--soft)" />
                <rect x="-9" y="-2.5" width="18" height="5" rx="1.8" fill="var(--fg)" />
              </g>
            </g>
            <g transform="translate(17.5 12.5)">
              <g class="beat13">
                <rect x="-15.5" y="-10.5" width="31" height="21" rx="4" fill="var(--ink)" />
                <g class="beat12">
                  <circle cx="0" cy="0" r="7" fill="var(--warm)" />
                </g>
              </g>
            </g>
            <g transform="translate(52.5 12.5)">
              <g class="beat14">
                <rect x="-15.5" y="-10.5" width="31" height="21" rx="4" fill="var(--soft)" />
                <rect x="-5" y="-2.5" width="10" height="5" rx="1.8" fill="var(--fg)" />
              </g>
            </g>
            <g transform="translate(-52.5 37.5)">
              <g class="beat15">
                <rect x="-15.5" y="-10.5" width="31" height="21" rx="4" fill="var(--soft)" />
                <rect x="-8.5" y="-2.5" width="17" height="5" rx="1.8" fill="var(--fg)" />
              </g>
            </g>
            <g transform="translate(-17.5 37.5)">
              <g class="beat16">
                <rect x="-15.5" y="-10.5" width="31" height="21" rx="4" fill="var(--soft)" />
                <rect x="-6.5" y="-2.5" width="13" height="5" rx="1.8" fill="var(--fg)" />
              </g>
            </g>
            <g transform="translate(17.5 37.5)">
              <g class="beat17">
                <rect x="-15.5" y="-10.5" width="31" height="21" rx="4" fill="var(--soft)" />
                <rect x="-10" y="-2.5" width="20" height="5" rx="1.8" fill="var(--fg)" />
              </g>
            </g>
            <g transform="translate(52.5 37.5)">
              <g class="beat18">
                <rect x="-15.5" y="-10.5" width="31" height="21" rx="4" fill="var(--soft)" />
                <rect x="-8" y="-2.5" width="16" height="5" rx="1.8" fill="var(--fg)" />
              </g>
            </g>
            <g class="beat19">
              <circle cx="0" cy="0" r="12" fill="none" stroke="var(--warm)" stroke-width="3" />
            </g>
          </svg>
          <div class="band">
            <div class="bay">
              <div class="node seal ">
                <Icon name="eye" size={21} />
              </div>
              <div class="node keycap beat1">C3</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
