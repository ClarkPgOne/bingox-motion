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
    50% {
      transform: translate(-8px, -5px) rotate(0deg) scale(1, 1);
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
    50% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat3 {
    animation: phase3 var(--d) var(--ease) calc(var(--d) * -0.25) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase4 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(8px, 5px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat4 {
    animation: phase4 var(--d) var(--ease) calc(var(--d) * -0.5) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase5 {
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
  .beat5 {
    animation: phase5 var(--d) var(--ease) calc(var(--d) * -0.11) infinite both;
  }
  @keyframes phase6 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(64px, 0px) rotate(0deg) scale(1, 1);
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
    50% {
      transform: translate(64px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat7 {
    animation: phase7 var(--d) var(--ease) calc(var(--d) * -0.29) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes phase8 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(64px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
  }
  .beat8 {
    animation: phase8 var(--d) var(--ease) calc(var(--d) * -0.58) infinite both;
    transform-box: fill-box;
    transform-origin: center;
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="console">
        <div class="band">
          <div class="bay">
            <div class="node seal ">
              <Icon name="sun" size={21} />
            </div>
            <div class="node digits beat1">22°</div>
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
              <g class="beat2">
                <path
                  d="M-39 0L-37.34 1.87L-35.68 3.7L-34.02 5.47L-32.36 7.13L-30.7 8.68L-29.04 10.06L-27.38 11.27L-25.72 12.28L-24.06 13.06L-22.4 13.62L-20.74 13.93L-19.09 13.99L-17.43 13.8L-15.77 13.37L-14.11 12.7L-12.45 11.8L-10.79 10.69L-9.13 9.39L-7.47 7.92L-5.81 6.31L-4.15 4.59L-2.49 2.79L-0.83 0.94L0.83 -0.94L2.49 -2.79L4.15 -4.59L5.81 -6.31L7.47 -7.92L9.13 -9.39L10.79 -10.69L12.45 -11.8L14.11 -12.7L15.77 -13.37L17.43 -13.8L19.09 -13.99L20.74 -13.93L22.4 -13.62L24.06 -13.06L25.72 -12.28L27.38 -11.27L29.04 -10.06L30.7 -8.68L32.36 -7.13L34.02 -5.47L35.68 -3.7L37.34 -1.87L39 0"
                  stroke="var(--ink)"
                  stroke-width="3"
                  fill="none"
                />
              </g>
              <g class="beat3">
                <path
                  d="M-39 11.78L-37.34 12.68L-35.68 13.36L-34.02 13.8L-32.36 13.99L-30.7 13.93L-29.04 13.63L-27.38 13.08L-25.72 12.29L-24.06 11.29L-22.4 10.09L-20.74 8.71L-19.09 7.17L-17.43 5.5L-15.77 3.73L-14.11 1.9L-12.45 0.04L-10.79 -1.83L-9.13 -3.66L-7.47 -5.43L-5.81 -7.1L-4.15 -8.65L-2.49 -10.04L-0.83 -11.25L0.83 -12.26L2.49 -13.05L4.15 -13.61L5.81 -13.93L7.47 -13.99L9.13 -13.81L10.79 -13.38L12.45 -12.71L14.11 -11.82L15.77 -10.71L17.43 -9.42L19.09 -7.95L20.74 -6.35L22.4 -4.63L24.06 -2.82L25.72 -0.97L27.38 0.9L29.04 2.75L30.7 4.56L32.36 6.28L34.02 7.89L35.68 9.36L37.34 10.67L39 11.78"
                  stroke="var(--warm)"
                  stroke-width="3"
                  fill="none"
                />
              </g>
              <g class="beat4">
                <path
                  d="M-39 12.73L-37.34 11.84L-35.68 10.74L-34.02 9.45L-32.36 7.98L-30.7 6.38L-29.04 4.66L-27.38 2.86L-25.72 1.01L-24.06 -0.86L-22.4 -2.72L-20.74 -4.52L-19.09 -6.25L-17.43 -7.86L-15.77 -9.34L-14.11 -10.64L-12.45 -11.76L-10.79 -12.67L-9.13 -13.35L-7.47 -13.79L-5.81 -13.99L-4.15 -13.94L-2.49 -13.64L-0.83 -13.09L0.83 -12.31L2.49 -11.31L4.15 -10.11L5.81 -8.73L7.47 -7.2L9.13 -5.53L10.79 -3.77L12.45 -1.94L14.11 -0.07L15.77 1.79L17.43 3.63L19.09 5.4L20.74 7.07L22.4 8.62L24.06 10.01L25.72 11.23L27.38 12.24L29.04 13.04L30.7 13.6L32.36 13.92L34.02 13.99L35.68 13.82L37.34 13.39L39 12.73"
                  stroke="var(--aqua)"
                  stroke-width="3"
                  fill="none"
                />
              </g>
            </svg>
          </div>
          <div class="bay">
            <div class="node seal ">
              <Icon name="moon" size={21} />
            </div>
            <div class="node digits beat5">16°</div>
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
              <path d="M-38 -14L38 -14" stroke="var(--border)" stroke-width="4" fill="none" />
              <g class="beat6">
                <circle cx="-32" cy="-14" r="6" fill="var(--ink)" />
              </g>
              <path d="M-38 0L38 0" stroke="var(--border)" stroke-width="4" fill="none" />
              <g class="beat7">
                <circle cx="-32" cy="0" r="6" fill="var(--warm)" />
              </g>
              <path d="M-38 14L38 14" stroke="var(--border)" stroke-width="4" fill="none" />
              <g class="beat8">
                <circle cx="-32" cy="14" r="6" fill="var(--aqua)" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
