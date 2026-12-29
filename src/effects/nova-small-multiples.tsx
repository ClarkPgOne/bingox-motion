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
    border-top: 4px solid var(--ink);
    box-shadow: 0 10px 32px var(--aura);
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
      stroke-dashoffset: 1;
    }
    20% {
      stroke-dashoffset: 0.65;
    }
    40% {
      stroke-dashoffset: 0.05;
    }
    60% {
      stroke-dashoffset: 0;
    }
    80% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: 1;
    }
  }
  .beat1 {
    animation: phase1 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase2 {
    0% {
      stroke-dashoffset: 1;
    }
    20% {
      stroke-dashoffset: 0.65;
    }
    40% {
      stroke-dashoffset: 0.05;
    }
    60% {
      stroke-dashoffset: 0;
    }
    80% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: 1;
    }
  }
  .beat2 {
    animation: phase2 var(--d) var(--ease) calc(var(--d) * 0.03) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase3 {
    0% {
      stroke-dashoffset: 1;
    }
    20% {
      stroke-dashoffset: 0.65;
    }
    40% {
      stroke-dashoffset: 0.05;
    }
    60% {
      stroke-dashoffset: 0;
    }
    80% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: 1;
    }
  }
  .beat3 {
    animation: phase3 var(--d) var(--ease) calc(var(--d) * 0.06) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase4 {
    0% {
      stroke-dashoffset: 1;
    }
    20% {
      stroke-dashoffset: 0.65;
    }
    40% {
      stroke-dashoffset: 0.05;
    }
    60% {
      stroke-dashoffset: 0;
    }
    80% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: 1;
    }
  }
  .beat4 {
    animation: phase4 var(--d) var(--ease) calc(var(--d) * 0.09) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase5 {
    0% {
      stroke-dashoffset: 1;
    }
    20% {
      stroke-dashoffset: 0.65;
    }
    40% {
      stroke-dashoffset: 0.05;
    }
    60% {
      stroke-dashoffset: 0;
    }
    80% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: 1;
    }
  }
  .beat5 {
    animation: phase5 var(--d) var(--ease) calc(var(--d) * 0.12) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase6 {
    0% {
      stroke-dashoffset: 1;
    }
    20% {
      stroke-dashoffset: 0.65;
    }
    40% {
      stroke-dashoffset: 0.05;
    }
    60% {
      stroke-dashoffset: 0;
    }
    80% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: 1;
    }
  }
  .beat6 {
    animation: phase6 var(--d) var(--ease) calc(var(--d) * 0.15) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase7 {
    0% {
      stroke-dashoffset: 1;
    }
    20% {
      stroke-dashoffset: 0.65;
    }
    40% {
      stroke-dashoffset: 0.05;
    }
    60% {
      stroke-dashoffset: 0;
    }
    80% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: 1;
    }
  }
  .beat7 {
    animation: phase7 var(--d) var(--ease) calc(var(--d) * 0.18) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase8 {
    0% {
      stroke-dashoffset: 1;
    }
    20% {
      stroke-dashoffset: 0.65;
    }
    40% {
      stroke-dashoffset: 0.05;
    }
    60% {
      stroke-dashoffset: 0;
    }
    80% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: 1;
    }
  }
  .beat8 {
    animation: phase8 var(--d) var(--ease) calc(var(--d) * 0.21) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase9 {
    0% {
      stroke-dashoffset: 1;
    }
    20% {
      stroke-dashoffset: 0.65;
    }
    40% {
      stroke-dashoffset: 0.05;
    }
    60% {
      stroke-dashoffset: 0;
    }
    80% {
      stroke-dashoffset: 0;
    }
    100% {
      stroke-dashoffset: 1;
    }
  }
  .beat9 {
    animation: phase9 var(--d) var(--ease) calc(var(--d) * 0.24) infinite both;
    stroke-dasharray: 1;
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="console">
        <div class="band">
          <svg
            width="158"
            height="132"
            viewBox="-82 -68 164 136"
            stroke-linejoin="round"
            stroke-linecap="round"
            overflow="visible"
          >
            <g transform="translate(-44 -35)">
              <path
                class="beat1"
                d="M-17 2L-14.57 5.56L-12.14 8.74L-9.71 11.2L-7.29 12.66L-4.86 12.97L-2.43 12.09L0 10.13L2.43 7.29L4.86 3.88L7.29 0.26L9.71 -3.16L12.14 -6.03L14.57 -8.03L17 -8.95"
                stroke="var(--ink)"
                stroke-width="2.4"
                fill="none"
                pathLength="1"
              />
            </g>
            <g transform="translate(0 -35)">
              <path
                class="beat2"
                d="M-17 11.26L-14.57 11.76L-12.14 10.12L-9.71 8.07L-7.29 6.75L-4.86 5.76L-2.43 3.69L0 -0.34L2.43 -5.55L4.86 -9.93L7.29 -11.76L9.71 -10.95L12.14 -8.98L14.57 -7.4L17 -6.5"
                stroke="var(--warm)"
                stroke-width="2.4"
                fill="none"
                pathLength="1"
              />
            </g>
            <g transform="translate(44 -35)">
              <path
                class="beat3"
                d="M-17 12L-14.57 7.15L-12.14 3.79L-9.71 3.58L-7.29 -2.24L-4.86 -7.03L-2.43 -6.49L0 -9.85L2.43 -12.89L4.86 -9.32L7.29 -8.34L9.71 -8.68L12.14 -2.65L14.57 1.37L17 1.71"
                stroke="var(--aqua)"
                stroke-width="2.4"
                fill="none"
                pathLength="1"
              />
            </g>
            <g transform="translate(-44 0)">
              <path
                class="beat4"
                d="M-17 3.55L-14.57 -4.04L-12.14 -3.53L-9.71 -10.07L-7.29 -8.48L-4.86 -12.5L-2.43 -9.29L0 -10.19L2.43 -5.75L4.86 -3.97L7.29 0.49L9.71 3.71L12.14 6.63L14.57 9.83L17 9.9"
                stroke="var(--ink)"
                stroke-width="2.4"
                fill="none"
                pathLength="1"
              />
            </g>
            <g transform="translate(0 0)">
              <path
                class="beat5"
                d="M-17 -6.32L-14.57 -11.51L-12.14 -11.28L-9.71 -8.89L-7.29 -10.95L-4.86 -5.69L-2.43 -2.44L0 -1.63L2.43 5.51L4.86 6.72L7.29 8.02L9.71 12.72L12.14 9.66L14.57 9.64L17 9.63"
                stroke="var(--warm)"
                stroke-width="2.4"
                fill="none"
                pathLength="1"
              />
            </g>
            <g transform="translate(44 0)">
              <path
                class="beat6"
                d="M-17 -8.55L-14.57 -8.4L-12.14 -8.1L-9.71 -4.7L-7.29 1.22L-4.86 5.93L-2.43 7.37L0 7.6L2.43 9.42L4.86 11.98L7.29 11.85L9.71 7.9L12.14 3.03L14.57 0.35L17 -0.87"
                stroke="var(--aqua)"
                stroke-width="2.4"
                fill="none"
                pathLength="1"
              />
            </g>
            <g transform="translate(-44 35)">
              <path
                class="beat7"
                d="M-17 -1.07L-14.57 2.44L-12.14 5.74L-9.71 8.46L-7.29 10.32L-4.86 11.08L-2.43 10.66L0 9.08L2.43 6.49L4.86 3.17L7.29 -0.54L9.71 -4.24L12.14 -7.54L14.57 -10.09L17 -11.59"
                stroke="var(--ink)"
                stroke-width="2.4"
                fill="none"
                pathLength="1"
              />
            </g>
            <g transform="translate(0 35)">
              <path
                class="beat8"
                d="M-17 9.23L-14.57 11.03L-12.14 11.07L-9.71 9.8L-7.29 7.9L-4.86 5.89L-2.43 3.93L0 1.86L2.43 -0.64L4.86 -3.73L7.29 -7.18L9.71 -10.34L12.14 -12.35L14.57 -12.52L17 -10.56"
                stroke="var(--warm)"
                stroke-width="2.4"
                fill="none"
                pathLength="1"
              />
            </g>
            <g transform="translate(44 35)">
              <path
                class="beat9"
                d="M-17 12.88L-14.57 9.49L-12.14 5.7L-9.71 5.48L-7.29 2.82L-4.86 -3.79L-2.43 -7.08L0 -6.81L2.43 -9.53L4.86 -12.93L7.29 -10.71L9.71 -6.86L12.14 -6.63L14.57 -4.9L17 1.5"
                stroke="var(--aqua)"
                stroke-width="2.4"
                fill="none"
                pathLength="1"
              />
            </g>
          </svg>
          <div class="band">
            <div class="bay">
              <div class="node seal ">
                <Icon name="grid" size={21} />
              </div>
              <div class="node keycap ">3x3</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
