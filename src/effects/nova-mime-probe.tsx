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
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(25px, -6px) rotate(-24deg) scale(1, 1);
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
      transform: translate(0px, 0px) rotate(0deg) scale(0.02, 1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.02, 1);
    }
  }
  .beat2 {
    animation: phase2 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: left;
  }
  @keyframes phase3 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.02, 1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.02, 1);
    }
  }
  .beat3 {
    animation: phase3 var(--d) var(--ease) calc(var(--d) * -0.12) infinite both;
    transform-box: fill-box;
    transform-origin: left;
  }
  @keyframes phase4 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.02, 1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.02, 1);
    }
  }
  .beat4 {
    animation: phase4 var(--d) var(--ease) calc(var(--d) * -0.24) infinite both;
    transform-box: fill-box;
    transform-origin: left;
  }
  @keyframes phase5 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.02, 1);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.02, 1);
    }
  }
  .beat5 {
    animation: phase5 var(--d) var(--ease) calc(var(--d) * -0.36) infinite both;
    transform-box: fill-box;
    transform-origin: left;
  }
  @keyframes phase6 {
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
  .beat6 {
    animation: phase6 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase7 {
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
  .beat7 {
    animation: phase7 var(--d) var(--ease) calc(var(--d) * -0.03) infinite both;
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
              <g class="beat1">
                <circle cx="0" cy="0" r="13" fill="none" stroke="var(--ink)" stroke-width="4" />
                <path d="M10 10L19 19" stroke="var(--ink)" stroke-width="6" fill="none" />
              </g>
            </svg>
          </div>
          <div class="node  beat7">
            <svg
              width="61"
              height="56"
              viewBox="-30.5 -28 61 56"
              stroke-linecap="round"
              stroke-linejoin="round"
              overflow="visible"
            >
              <rect x="-18" y="-24" width="36" height="48" rx="4" fill="var(--soft)" />
              <g class="beat2">
                <rect x="-13" y="-15" width="26" height="4" rx="3" fill="var(--inktext)" />
              </g>
              <g class="beat3">
                <rect x="-13" y="-7" width="26" height="4" rx="3" fill="var(--dim)" />
              </g>
              <g class="beat4">
                <rect x="-13" y="1" width="26" height="4" rx="3" fill="var(--dim)" />
              </g>
              <g class="beat5">
                <rect x="-13" y="9" width="16" height="4" rx="3" fill="var(--dim)" />
              </g>
              <g class="beat6">
                <circle cx="14" cy="15" r="7" fill="var(--warm)" />
              </g>
            </svg>
          </div>
        </div>
        <div class="band">
          <div class="node seal ">
            <Icon name="info" size={21} />
          </div>
          <div class="node keycap beat8">SVG</div>
        </div>
      </div>
    </section>
  )
}
