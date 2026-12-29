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
      transform: translate(-30px, -21px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 7px) rotate(0deg) scale(0.72, 0.72);
    }
    100% {
      transform: translate(0px, 22px) rotate(0deg) scale(0.01, 0.01);
    }
  }
  .beat1 {
    animation: phase1 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase2 {
    0% {
      transform: translate(-15px, -21px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 7px) rotate(0deg) scale(0.72, 0.72);
    }
    100% {
      transform: translate(0px, 22px) rotate(0deg) scale(0.01, 0.01);
    }
  }
  .beat2 {
    animation: phase2 var(--d) var(--ease) calc(var(--d) * -0.2) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase3 {
    0% {
      transform: translate(0px, -21px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 7px) rotate(0deg) scale(0.72, 0.72);
    }
    100% {
      transform: translate(0px, 22px) rotate(0deg) scale(0.01, 0.01);
    }
  }
  .beat3 {
    animation: phase3 var(--d) var(--ease) calc(var(--d) * -0.4) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase4 {
    0% {
      transform: translate(15px, -21px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 7px) rotate(0deg) scale(0.72, 0.72);
    }
    100% {
      transform: translate(0px, 22px) rotate(0deg) scale(0.01, 0.01);
    }
  }
  .beat4 {
    animation: phase4 var(--d) var(--ease) calc(var(--d) * -0.6) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase5 {
    0% {
      transform: translate(30px, -21px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 7px) rotate(0deg) scale(0.72, 0.72);
    }
    100% {
      transform: translate(0px, 22px) rotate(0deg) scale(0.01, 0.01);
    }
  }
  .beat5 {
    animation: phase5 var(--d) var(--ease) calc(var(--d) * -0.8) infinite both;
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
    animation: phase6 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase7 {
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
  .beat7 {
    animation: phase7 var(--d) var(--ease) calc(var(--d) * 0.12) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase8 {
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
  .beat8 {
    animation: phase8 var(--d) var(--ease) calc(var(--d) * 0.24) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase9 {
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
  .beat9 {
    animation: phase9 var(--d) var(--ease) calc(var(--d) * 0.36) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase10 {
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
  .beat10 {
    animation: phase10 var(--d) var(--ease) calc(var(--d) * 0.48) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase11 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 0px) rotate(0deg) scale(0.24, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat11 {
    animation: phase11 var(--d) var(--ease) calc(var(--d) * -0.03) infinite both;
  }
  @keyframes phase12 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(0px, 0px) rotate(155deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat12 {
    animation: phase12 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: right;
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
              <path
                d="M-42 -20H42L10 9V18H-10V9Z"
                stroke="var(--border)"
                stroke-width="2"
                fill="var(--soft)"
              />
              <g class="beat1">
                <circle cx="0" cy="0" r="4" fill="var(--ink)" />
              </g>
              <g class="beat2">
                <circle cx="0" cy="0" r="4" fill="var(--warm)" />
              </g>
              <g class="beat3">
                <circle cx="0" cy="0" r="4" fill="var(--aqua)" />
              </g>
              <g class="beat4">
                <circle cx="0" cy="0" r="4" fill="var(--ink)" />
              </g>
              <g class="beat5">
                <circle cx="0" cy="0" r="4" fill="var(--warm)" />
              </g>
            </svg>
          </div>
          <div class="node  beat11">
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
                <g class="beat6">
                  <rect x="-7" y="-7" width="14" height="14" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(-19 0)">
                <g class="beat7">
                  <rect x="-7" y="-7" width="14" height="14" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(0 0)">
                <g class="beat8">
                  <rect x="-7" y="-7" width="14" height="14" rx="3" fill="var(--warm)" />
                </g>
              </g>
              <g transform="translate(19 0)">
                <g class="beat9">
                  <rect x="-7" y="-7" width="14" height="14" rx="3" fill="var(--ink)" />
                </g>
              </g>
              <g transform="translate(38 0)">
                <g class="beat10">
                  <rect x="-7" y="-7" width="14" height="14" rx="3" fill="var(--ink)" />
                </g>
              </g>
            </svg>
          </div>
        </div>
        <div class="band">
          <div class="node seal ">
            <Icon name="settings" size={21} />
          </div>
          <div class="node  ">
            <svg
              width="66"
              height="56"
              viewBox="-33 -28 66 56"
              stroke-linecap="round"
              stroke-linejoin="round"
              overflow="visible"
            >
              <path d="M-23 13L-27 13" stroke="var(--inktext)" stroke-width="3" fill="none" />
              <path d="M-22.22 7.05L-26.08 6.01" stroke="var(--inktext)" stroke-width="3" fill="none" />
              <path d="M-19.92 1.5L-23.38 -0.5" stroke="var(--inktext)" stroke-width="3" fill="none" />
              <path
                d="M-16.26 -3.26L-19.09 -6.09"
                stroke="var(--inktext)"
                stroke-width="3"
                fill="none"
              />
              <path d="M-11.5 -6.92L-13.5 -10.38" stroke="var(--inktext)" stroke-width="3" fill="none" />
              <path d="M-5.95 -9.22L-6.99 -13.08" stroke="var(--inktext)" stroke-width="3" fill="none" />
              <path d="M0 -10L0 -14" stroke="var(--inktext)" stroke-width="3" fill="none" />
              <path d="M5.95 -9.22L6.99 -13.08" stroke="var(--inktext)" stroke-width="3" fill="none" />
              <path d="M11.5 -6.92L13.5 -10.38" stroke="var(--inktext)" stroke-width="3" fill="none" />
              <path d="M16.26 -3.26L19.09 -6.09" stroke="var(--inktext)" stroke-width="3" fill="none" />
              <path d="M19.92 1.5L23.38 -0.5" stroke="var(--warm)" stroke-width="3" fill="none" />
              <path d="M22.22 7.05L26.08 6.01" stroke="var(--warm)" stroke-width="3" fill="none" />
              <path d="M23 13L27 13" stroke="var(--warm)" stroke-width="3" fill="none" />
              <g class="beat12">
                <path d="M-17 10L0 10" stroke="var(--fg)" stroke-width="3" fill="none" />
              </g>
              <circle cx="0" cy="10" r="4" fill="var(--ink)" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
