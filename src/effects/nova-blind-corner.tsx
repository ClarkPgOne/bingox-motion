import { Icon } from '@bingox/ui'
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
      transform: translate(19px, -3px) rotate(16deg) scale(1, 1);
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
  .beat2 {
    animation: phase2 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase3 {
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
  .beat3 {
    animation: phase3 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
  @keyframes phase4 {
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
  .beat4 {
    animation: phase4 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase5 {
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
  .beat5 {
    animation: phase5 var(--d) var(--ease) calc(var(--d) * -0.06) infinite both;
  }
  @keyframes phase6 {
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
  .beat6 {
    animation: phase6 var(--d) var(--ease) calc(var(--d) * -0.08) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="console">
        <div class="band">
          <div class="node  beat3">
            <svg
              width="100"
              height="56"
              viewBox="-50 -28 100 56"
              stroke-linecap="round"
              stroke-linejoin="round"
              overflow="visible"
            >
              <path
                d="M-42 15L-19 -4L0 10L20 -12L42 3"
                stroke="var(--border)"
                stroke-width="5"
                fill="none"
              />
              <g class="beat1">
                <path
                  d="M0 5Q-22 -17 0 -21Q22 -17 0 5Z"
                  stroke="var(--ink)"
                  stroke-width="2"
                  fill="var(--ink)"
                />
                <circle cx="0" cy="-12" r="4" fill="var(--paper)" />
              </g>
              <g class="beat2">
                <circle cx="0" cy="10" r="7" fill="var(--ink)" />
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
              <g class="beat4">
                <circle cx="0" cy="0" r="13" fill="none" stroke="var(--ink)" stroke-width="4" />
                <path d="M10 10L19 19" stroke="var(--ink)" stroke-width="6" fill="none" />
              </g>
            </svg>
          </div>
        </div>
        <div class="band">
          <div class="node seal beat5">
            <Icon name="compass" size={21} />
          </div>
          <div class="node keycap beat6">No map</div>
        </div>
      </div>
    </section>
  )
}
