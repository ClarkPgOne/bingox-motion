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
      transform: translate(0px, 5px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, -6px) rotate(-4deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 5px) rotate(0deg) scale(1, 1);
    }
  }
  .beat1 {
    animation: phase1 var(--d) var(--ease) calc(var(--d) * -0.06) infinite both;
  }
  @keyframes phase2 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(25px, -6px) rotate(-24deg) scale(1, 1);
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
      opacity: 0;
      transform: translateX(-26px);
    }
    33.33% {
      opacity: 1;
      transform: translateX(1px);
    }
    66.67% {
      opacity: 1;
      transform: none;
    }
    100% {
      opacity: 0;
      transform: translateX(-26px);
    }
  }
  .beat3 {
    animation: phase3 var(--d) var(--ease) calc(var(--d) * -0.14) infinite both;
  }
  @keyframes phase4 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    33.33% {
      transform: translate(0px, -13px) rotate(0deg) scale(1.6, 1.6);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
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
      transform: translate(0px, -13px) rotate(0deg) scale(1.6, 1.6);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat5 {
    animation: phase5 var(--d) var(--ease) calc(var(--d) * 0.13) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase6 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    33.33% {
      transform: translate(0px, -13px) rotate(0deg) scale(1.6, 1.6);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat6 {
    animation: phase6 var(--d) var(--ease) calc(var(--d) * 0.26) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase7 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    33.33% {
      transform: translate(0px, -13px) rotate(0deg) scale(1.6, 1.6);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat7 {
    animation: phase7 var(--d) var(--ease) calc(var(--d) * 0.39) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase8 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    33.33% {
      transform: translate(0px, -13px) rotate(0deg) scale(1.6, 1.6);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat8 {
    animation: phase8 var(--d) var(--ease) calc(var(--d) * 0.52) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase9 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(72px, 0px) rotate(0deg) scale(1, 1);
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
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="console">
        <div class="band">
          <div class="node keycap ">K</div>
          <div class="node keycap ">J</div>
          <div class="node keycap beat1">L</div>
        </div>
        <div class="band">
          <div class="node seal ">
            <Icon name="grid" size={21} />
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
              <g transform="translate(-32.5 -12)">
                <rect x="-5" y="-4" width="10" height="8" rx="3" fill="var(--border)" />
              </g>
              <g transform="translate(-19.5 -12)">
                <rect x="-5" y="-4" width="10" height="8" rx="3" fill="var(--border)" />
              </g>
              <g transform="translate(-6.5 -12)">
                <rect x="-5" y="-4" width="10" height="8" rx="3" fill="var(--border)" />
              </g>
              <g transform="translate(6.5 -12)">
                <rect x="-5" y="-4" width="10" height="8" rx="3" fill="var(--border)" />
              </g>
              <g transform="translate(19.5 -12)">
                <rect x="-5" y="-4" width="10" height="8" rx="3" fill="var(--border)" />
              </g>
              <g transform="translate(32.5 -12)">
                <rect x="-5" y="-4" width="10" height="8" rx="3" fill="var(--border)" />
              </g>
              <g transform="translate(-32.5 0)">
                <rect x="-5" y="-4" width="10" height="8" rx="3" fill="var(--border)" />
              </g>
              <g transform="translate(-19.5 0)">
                <rect x="-5" y="-4" width="10" height="8" rx="3" fill="var(--border)" />
              </g>
              <g transform="translate(-6.5 0)">
                <rect x="-5" y="-4" width="10" height="8" rx="3" fill="var(--border)" />
              </g>
              <g transform="translate(6.5 0)">
                <rect x="-5" y="-4" width="10" height="8" rx="3" fill="var(--warm)" />
              </g>
              <g transform="translate(19.5 0)">
                <rect x="-5" y="-4" width="10" height="8" rx="3" fill="var(--border)" />
              </g>
              <g transform="translate(32.5 0)">
                <rect x="-5" y="-4" width="10" height="8" rx="3" fill="var(--border)" />
              </g>
              <g transform="translate(-32.5 12)">
                <rect x="-5" y="-4" width="10" height="8" rx="3" fill="var(--border)" />
              </g>
              <g transform="translate(-19.5 12)">
                <rect x="-5" y="-4" width="10" height="8" rx="3" fill="var(--border)" />
              </g>
              <g transform="translate(-6.5 12)">
                <rect x="-5" y="-4" width="10" height="8" rx="3" fill="var(--border)" />
              </g>
              <g transform="translate(6.5 12)">
                <rect x="-5" y="-4" width="10" height="8" rx="3" fill="var(--border)" />
              </g>
              <g transform="translate(19.5 12)">
                <rect x="-5" y="-4" width="10" height="8" rx="3" fill="var(--border)" />
              </g>
              <g transform="translate(32.5 12)">
                <rect x="-5" y="-4" width="10" height="8" rx="3" fill="var(--border)" />
              </g>
              <g class="beat2">
                <circle cx="0" cy="0" r="13" fill="none" stroke="var(--ink)" stroke-width="4" />
                <path d="M10 10L19 19" stroke="var(--ink)" stroke-width="6" fill="none" />
              </g>
            </svg>
          </div>
          <div class="node seal beat3">
            <Icon name="right" size={21} />
          </div>
        </div>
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
              <g transform="translate(-34 0)">
                <g class="beat4">
                  <rect x="-7" y="-7" width="14" height="14" rx="5" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(-17 0)">
                <g class="beat5">
                  <rect x="-7" y="-7" width="14" height="14" rx="5" fill="var(--warm)" />
                </g>
              </g>
              <g transform="translate(0 0)">
                <g class="beat6">
                  <rect x="-7" y="-7" width="14" height="14" rx="5" fill="var(--aqua)" />
                </g>
              </g>
              <g transform="translate(17 0)">
                <g class="beat7">
                  <rect x="-7" y="-7" width="14" height="14" rx="5" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(34 0)">
                <g class="beat8">
                  <rect x="-7" y="-7" width="14" height="14" rx="5" fill="var(--warm)" />
                </g>
              </g>
              <g class="beat9">
                <circle cx="-36" cy="17" r="3" fill="var(--fg)" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
