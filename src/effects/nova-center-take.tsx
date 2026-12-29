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
      transform: translate(46.67px, 33.33px) rotate(0deg) scale(0.04, 0.04);
    }
    66.67% {
      transform: translate(46.67px, 33.33px) rotate(0deg) scale(0.04, 0.04);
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
      transform: translate(0px, 33.33px) rotate(0deg) scale(0.04, 0.04);
    }
    66.67% {
      transform: translate(0px, 33.33px) rotate(0deg) scale(0.04, 0.04);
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
      transform: translate(-46.67px, 33.33px) rotate(0deg) scale(0.04, 0.04);
    }
    66.67% {
      transform: translate(-46.67px, 33.33px) rotate(0deg) scale(0.04, 0.04);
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
      transform: translate(46.67px, 0px) rotate(0deg) scale(0.04, 0.04);
    }
    66.67% {
      transform: translate(46.67px, 0px) rotate(0deg) scale(0.04, 0.04);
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
      transform: translate(0px, 0px) rotate(0deg) scale(3, 3);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(3, 3);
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
      transform: translate(-46.67px, 0px) rotate(0deg) scale(0.04, 0.04);
    }
    66.67% {
      transform: translate(-46.67px, 0px) rotate(0deg) scale(0.04, 0.04);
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
      transform: translate(46.67px, -33.33px) rotate(0deg) scale(0.04, 0.04);
    }
    66.67% {
      transform: translate(46.67px, -33.33px) rotate(0deg) scale(0.04, 0.04);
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
      transform: translate(0px, -33.33px) rotate(0deg) scale(0.04, 0.04);
    }
    66.67% {
      transform: translate(0px, -33.33px) rotate(0deg) scale(0.04, 0.04);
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
      transform: translate(-46.67px, -33.33px) rotate(0deg) scale(0.04, 0.04);
    }
    66.67% {
      transform: translate(-46.67px, -33.33px) rotate(0deg) scale(0.04, 0.04);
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
            <g transform="translate(-46.67 -33.33)">
              <g class="beat2">
                <rect x="-21.33" y="-14.67" width="42.67" height="29.33" rx="6" fill="var(--ink)" />
                <rect x="-11" y="-1.5" width="22" height="3" rx="1" fill="#ffffffaa" />
              </g>
            </g>
            <g transform="translate(0 -33.33)">
              <g class="beat3">
                <rect x="-21.33" y="-14.67" width="42.67" height="29.33" rx="6" fill="var(--warm)" />
                <rect x="-11" y="-1.5" width="22" height="3" rx="1" fill="#ffffffaa" />
              </g>
            </g>
            <g transform="translate(46.67 -33.33)">
              <g class="beat4">
                <rect x="-21.33" y="-14.67" width="42.67" height="29.33" rx="6" fill="var(--aqua)" />
                <rect x="-11" y="-1.5" width="22" height="3" rx="1" fill="#ffffffaa" />
              </g>
            </g>
            <g transform="translate(-46.67 0)">
              <g class="beat5">
                <rect x="-21.33" y="-14.67" width="42.67" height="29.33" rx="6" fill="var(--aqua)" />
                <rect x="-11" y="-1.5" width="22" height="3" rx="1" fill="#ffffffaa" />
              </g>
            </g>
            <g transform="translate(0 0)">
              <g class="beat6">
                <rect x="-21.33" y="-14.67" width="42.67" height="29.33" rx="6" fill="var(--inktext)" />
                <rect x="-11" y="-1.5" width="22" height="3" rx="1" fill="#ffffffaa" />
              </g>
            </g>
            <g transform="translate(46.67 0)">
              <g class="beat7">
                <rect x="-21.33" y="-14.67" width="42.67" height="29.33" rx="6" fill="var(--ink)" />
                <rect x="-11" y="-1.5" width="22" height="3" rx="1" fill="#ffffffaa" />
              </g>
            </g>
            <g transform="translate(-46.67 33.33)">
              <g class="beat8">
                <rect x="-21.33" y="-14.67" width="42.67" height="29.33" rx="6" fill="var(--ink)" />
                <rect x="-11" y="-1.5" width="22" height="3" rx="1" fill="#ffffffaa" />
              </g>
            </g>
            <g transform="translate(0 33.33)">
              <g class="beat9">
                <rect x="-21.33" y="-14.67" width="42.67" height="29.33" rx="6" fill="var(--warm)" />
                <rect x="-11" y="-1.5" width="22" height="3" rx="1" fill="#ffffffaa" />
              </g>
            </g>
            <g transform="translate(46.67 33.33)">
              <g class="beat10">
                <rect x="-21.33" y="-14.67" width="42.67" height="29.33" rx="6" fill="var(--aqua)" />
                <rect x="-11" y="-1.5" width="22" height="3" rx="1" fill="#ffffffaa" />
              </g>
            </g>
          </svg>
          <div class="band">
            <div class="bay">
              <div class="node seal ">
                <Icon name="expand" size={21} />
              </div>
              <div class="node copy beat1">Focus</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
