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
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(-6px, 6px) rotate(0deg) scale(0.6, 0.6);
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
  .beat3 {
    animation: phase3 var(--d) var(--ease) calc(var(--d) * -0.08) infinite both;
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
          <div class="node  ">
            <svg
              width="100"
              height="56"
              viewBox="-50 -28 100 56"
              stroke-linecap="round"
              stroke-linejoin="round"
              overflow="visible"
            >
              <rect x="-39" y="-22" width="78" height="44" rx="3" fill="var(--soft)" />
              <path
                d="M-37 16L-18 -6L-7 4L13 -15L38 17Z"
                stroke="var(--inktext)"
                stroke-width="1"
                fill="var(--ink)"
              />
              <circle cx="-26" cy="-13" r="4" fill="var(--warm)" />
              <g class="beat2">
                <path
                  d="M-32 -9V-20H-17M19 20H32V6M-32 9V20H-17M19 -20H32V-6"
                  stroke="var(--fg)"
                  stroke-width="3"
                  fill="none"
                />
              </g>
            </svg>
          </div>
        </div>
        <div class="band">
          <div class="node seal ">
            <Icon name="eye" size={21} />
          </div>
          <div class="node  beat3">
            <Tag tone="primary" dot>
              Before
            </Tag>
          </div>
        </div>
      </div>
    </section>
  )
}
