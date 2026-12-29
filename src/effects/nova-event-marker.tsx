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
    background-image: radial-gradient(var(--border) 0.65px, transparent 0.65px);
    background-size: 9px 9px;
    border: 2px solid var(--paper);
    border-radius: 16px;
    box-shadow: 0 14px 16px #080e291b;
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
      transform: translate(70px, 0px) rotate(0deg) scale(1, 1);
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
    33.33% {
      transform: translate(0px, -6px) rotate(45deg) scale(0.8, 0.8);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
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
      transform: translate(0px, -6px) rotate(45deg) scale(0.8, 0.8);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat3 {
    animation: phase3 var(--d) var(--ease) calc(var(--d) * 0.12) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase4 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    33.33% {
      transform: translate(0px, -6px) rotate(45deg) scale(0.8, 0.8);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat4 {
    animation: phase4 var(--d) var(--ease) calc(var(--d) * 0.24) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase5 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    33.33% {
      transform: translate(0px, -6px) rotate(45deg) scale(0.8, 0.8);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat5 {
    animation: phase5 var(--d) var(--ease) calc(var(--d) * 0.36) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase6 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    33.33% {
      transform: translate(0px, -6px) rotate(45deg) scale(0.8, 0.8);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat6 {
    animation: phase6 var(--d) var(--ease) calc(var(--d) * 0.48) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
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
              <g transform="translate(-40 0)">
                <rect x="-1" y="-13" width="2" height="20" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(-36 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(-32 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(-28 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(-24 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(-20 0)">
                <rect x="-1" y="-13" width="2" height="20" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(-16 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(-12 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(-8 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(-4 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(0 0)">
                <rect x="-1" y="-13" width="2" height="20" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(4 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(8 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(12 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(16 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(20 0)">
                <rect x="-1" y="-13" width="2" height="20" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(24 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(28 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(32 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(36 0)">
                <rect x="-1" y="-13" width="2" height="10" rx="1" fill="var(--dim)" />
              </g>
              <g transform="translate(40 0)">
                <rect x="-1" y="-13" width="2" height="20" rx="1" fill="var(--dim)" />
              </g>
              <g class="beat1">
                <path d="M-35 0L-42 11H-28Z" stroke="var(--warm)" stroke-width="2" fill="var(--warm)" />
                <rect x="-37" y="-17" width="4" height="18" rx="3" fill="var(--ink)" />
              </g>
            </svg>
          </div>
          <div class="node  ">
            <svg
              width="100"
              height="34"
              viewBox="-50 -17 100 34"
              stroke-linecap="round"
              stroke-linejoin="round"
              overflow="visible"
            >
              <rect x="-45" y="-2" width="90" height="4" rx="3" fill="var(--border)" />
              <g transform="translate(-38 0)">
                <g class="beat2">
                  <rect x="-7" y="-7" width="14" height="14" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(-19 0)">
                <g class="beat3">
                  <rect x="-7" y="-7" width="14" height="14" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(0 0)">
                <g class="beat4">
                  <rect x="-7" y="-7" width="14" height="14" rx="3" fill="var(--warm)" />
                </g>
              </g>
              <g transform="translate(19 0)">
                <g class="beat5">
                  <rect x="-7" y="-7" width="14" height="14" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(38 0)">
                <g class="beat6">
                  <rect x="-7" y="-7" width="14" height="14" rx="3" fill="var(--ink)" />
                </g>
              </g>
            </svg>
          </div>
        </div>
        <div class="band">
          <div class="node seal ">
            <Icon name="compass" size={21} />
          </div>
          <div class="node keycap ">12:04</div>
        </div>
      </div>
    </section>
  )
}
