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
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.09);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.09);
    }
  }
  .beat1 {
    animation: phase1 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase2 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.09);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.09);
    }
  }
  .beat2 {
    animation: phase2 var(--d) var(--ease) calc(var(--d) * -0.09) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase3 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.09);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.09);
    }
  }
  .beat3 {
    animation: phase3 var(--d) var(--ease) calc(var(--d) * -0.18) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
  }
  @keyframes phase4 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.09);
    }
    33.33% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    66.67% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    100% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 0.09);
    }
  }
  .beat4 {
    animation: phase4 var(--d) var(--ease) calc(var(--d) * -0.27) infinite both;
    transform-box: fill-box;
    transform-origin: bottom;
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
            <g transform="translate(0 -34)">
              <path
                d="M-70 0L-65.48 -0.24L-60.97 -0.93L-56.45 -2.06L-51.94 -3.58L-47.42 -5.42L-42.9 -7.51L-38.39 -9.76L-33.87 -12.08L-29.35 -14.38L-24.84 -16.56L-20.32 -18.54L-15.81 -20.23L-11.29 -21.55L-6.77 -22.47L-2.26 -22.94L2.26 -22.94L6.77 -22.47L11.29 -21.55L15.81 -20.23L20.32 -18.54L24.84 -16.56L29.35 -14.38L33.87 -12.08L38.39 -9.76L42.9 -7.51L47.42 -5.42L51.94 -3.58L56.45 -2.06L60.97 -0.93L65.48 -0.24L70 0"
                stroke="var(--border)"
                stroke-width="2"
                fill="none"
              />
              <g class="beat1">
                <path
                  d="M-70 0L-65.48 -0.39L-60.97 -1.41L-56.45 -2.69L-51.94 -3.83L-47.42 -4.59L-42.9 -5.05L-38.39 -5.63L-33.87 -6.98L-29.35 -9.7L-24.84 -14.08L-20.32 -19.92L-15.81 -26.46L-11.29 -32.57L-6.77 -37.04L-2.26 -38.9L2.26 -37.74L6.77 -33.83L11.29 -28.03L15.81 -21.57L20.32 -15.63L24.84 -11.1L29.35 -8.29L33.87 -6.99L38.39 -6.61L42.9 -6.41L47.42 -5.84L51.94 -4.69L56.45 -3.12L60.97 -1.54L65.48 -0.4L70 0L70 5H-70Z"
                  stroke="var(--paper)"
                  stroke-width="1"
                  fill="var(--ink)"
                />
              </g>
            </g>
            <g transform="translate(0 -11)">
              <path
                d="M-70 0L-65.48 -0.24L-60.97 -0.93L-56.45 -2.06L-51.94 -3.58L-47.42 -5.42L-42.9 -7.51L-38.39 -9.76L-33.87 -12.08L-29.35 -14.38L-24.84 -16.56L-20.32 -18.54L-15.81 -20.23L-11.29 -21.55L-6.77 -22.47L-2.26 -22.94L2.26 -22.94L6.77 -22.47L11.29 -21.55L15.81 -20.23L20.32 -18.54L24.84 -16.56L29.35 -14.38L33.87 -12.08L38.39 -9.76L42.9 -7.51L47.42 -5.42L51.94 -3.58L56.45 -2.06L60.97 -0.93L65.48 -0.24L70 0"
                stroke="var(--border)"
                stroke-width="2"
                fill="none"
              />
              <g class="beat2">
                <path
                  d="M-70 0L-65.48 -0.14L-60.97 -0.65L-56.45 -1.82L-51.94 -3.97L-47.42 -7.27L-42.9 -11.54L-38.39 -16.22L-33.87 -20.47L-29.35 -23.43L-24.84 -24.47L-20.32 -23.46L-15.81 -20.84L-11.29 -17.51L-6.77 -14.6L-2.26 -13.08L2.26 -13.49L6.77 -15.72L11.29 -19.1L15.81 -22.55L20.32 -24.96L24.84 -25.51L29.35 -23.92L33.87 -20.47L38.39 -15.88L42.9 -11.06L47.42 -6.83L51.94 -3.67L56.45 -1.67L60.97 -0.6L65.48 -0.13L70 0L70 5H-70Z"
                  stroke="var(--paper)"
                  stroke-width="1"
                  fill="var(--warm)"
                />
              </g>
            </g>
            <g transform="translate(0 12)">
              <path
                d="M-70 0L-65.48 -0.24L-60.97 -0.93L-56.45 -2.06L-51.94 -3.58L-47.42 -5.42L-42.9 -7.51L-38.39 -9.76L-33.87 -12.08L-29.35 -14.38L-24.84 -16.56L-20.32 -18.54L-15.81 -20.23L-11.29 -21.55L-6.77 -22.47L-2.26 -22.94L2.26 -22.94L6.77 -22.47L11.29 -21.55L15.81 -20.23L20.32 -18.54L24.84 -16.56L29.35 -14.38L33.87 -12.08L38.39 -9.76L42.9 -7.51L47.42 -5.42L51.94 -3.58L56.45 -2.06L60.97 -0.93L65.48 -0.24L70 0"
                stroke="var(--border)"
                stroke-width="2"
                fill="none"
              />
              <g class="beat3">
                <path
                  d="M-70 0L-65.48 -0.4L-60.97 -1.5L-56.45 -2.98L-51.94 -4.4L-47.42 -5.39L-42.9 -5.88L-38.39 -6.16L-33.87 -6.85L-29.35 -8.62L-24.84 -12L-20.32 -17.04L-15.81 -23.28L-11.29 -29.73L-6.77 -35.16L-2.26 -38.41L2.26 -38.77L6.77 -36.15L11.29 -31.13L15.81 -24.79L20.32 -18.37L24.84 -12.92L29.35 -9.06L33.87 -6.84L38.39 -5.86L42.9 -5.46L47.42 -5L51.94 -4.13L56.45 -2.85L60.97 -1.46L65.48 -0.39L70 0L70 5H-70Z"
                  stroke="var(--paper)"
                  stroke-width="1"
                  fill="var(--aqua)"
                />
              </g>
            </g>
            <g transform="translate(0 35)">
              <path
                d="M-70 0L-65.48 -0.24L-60.97 -0.93L-56.45 -2.06L-51.94 -3.58L-47.42 -5.42L-42.9 -7.51L-38.39 -9.76L-33.87 -12.08L-29.35 -14.38L-24.84 -16.56L-20.32 -18.54L-15.81 -20.23L-11.29 -21.55L-6.77 -22.47L-2.26 -22.94L2.26 -22.94L6.77 -22.47L11.29 -21.55L15.81 -20.23L20.32 -18.54L24.84 -16.56L29.35 -14.38L33.87 -12.08L38.39 -9.76L42.9 -7.51L47.42 -5.42L51.94 -3.58L56.45 -2.06L60.97 -0.93L65.48 -0.24L70 0"
                stroke="var(--border)"
                stroke-width="2"
                fill="none"
              />
              <g class="beat4">
                <path
                  d="M-70 0L-65.48 -0.13L-60.97 -0.57L-56.45 -1.55L-51.94 -3.41L-47.42 -6.43L-42.9 -10.6L-38.39 -15.49L-33.87 -20.34L-29.35 -24.21L-24.84 -26.31L-20.32 -26.2L-15.81 -24.06L-11.29 -20.6L-6.77 -16.9L-2.26 -14.08L2.26 -12.97L6.77 -13.81L11.29 -16.24L15.81 -19.37L20.32 -22.09L24.84 -23.44L29.35 -22.86L33.87 -20.35L38.39 -16.42L42.9 -11.9L47.42 -7.64L51.94 -4.24L56.45 -1.96L60.97 -0.7L65.48 -0.14L70 0L70 5H-70Z"
                  stroke="var(--paper)"
                  stroke-width="1"
                  fill="var(--inktext)"
                />
              </g>
            </g>
          </svg>
          <div class="band">
            <div class="bay">
              <div class="node seal ">
                <Icon name="layers" size={21} />
              </div>
              <div class="node keycap ">PDF</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
