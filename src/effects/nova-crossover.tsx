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
  .beat1 {
    animation: phase1 var(--d) var(--ease) calc(var(--d) * -0.03) infinite both;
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
    animation: phase2 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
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
    animation: phase3 var(--d) var(--ease) calc(var(--d) * -0.21) infinite both;
    stroke-dasharray: 1;
  }
  @keyframes phase4 {
    0% {
      transform: translate(0px, 0px) rotate(0deg) scale(1, 1);
    }
    50% {
      transform: translate(140px, -32px) rotate(0deg) scale(1, 1);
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
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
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
            <path
              class="beat2"
              d="M-72 23.23L-68.14 19.19L-64.27 14.93L-60.41 10.49L-56.54 5.93L-52.68 1.3L-48.81 -3.34L-44.95 -7.95L-41.08 -12.46L-37.22 -16.83L-33.35 -21L-29.49 -24.93L-25.62 -28.56L-21.76 -31.86L-17.89 -34.79L-14.03 -37.32L-10.16 -39.4L-6.3 -41.03L-2.43 -42.18L1.43 -42.84L5.3 -42.99L9.16 -42.64L13.03 -41.8L16.89 -40.47L20.76 -38.66L24.62 -36.41L28.49 -33.73L32.35 -30.65L36.22 -27.22L40.08 -23.47L43.95 -19.44L47.81 -15.19L51.68 -10.76L55.54 -6.21L59.41 -1.58L63.27 3.07L67.14 7.68L71 12.2"
              stroke="var(--ink)"
              stroke-width="4"
              fill="none"
              pathLength="1"
            />
            <path
              class="beat3"
              d="M-72 -41.75L-68.14 -42.62L-64.27 -42.99L-60.41 -42.85L-56.54 -42.22L-52.68 -41.09L-48.81 -39.49L-44.95 -37.42L-41.08 -34.91L-37.22 -32L-33.35 -28.72L-29.49 -25.1L-25.62 -21.18L-21.76 -17.02L-17.89 -12.66L-14.03 -8.15L-10.16 -3.55L-6.3 1.09L-2.43 5.73L1.43 10.29L5.3 14.74L9.16 19.01L13.03 23.06L16.89 26.84L20.76 30.31L24.62 33.42L28.49 36.15L32.35 38.45L36.22 40.3L40.08 41.68L43.95 42.58L47.81 42.98L51.68 42.87L55.54 42.27L59.41 41.17L63.27 39.6L67.14 37.56L71 35.08"
              stroke="var(--warm)"
              stroke-width="4"
              fill="none"
              pathLength="1"
            />
            <g class="beat4">
              <circle cx="-70" cy="20" r="8" fill="var(--aqua)" />
            </g>
          </svg>
          <div class="band">
            <div class="bay">
              <div class="node seal ">
                <Icon name="bolt" size={21} />
              </div>
              <div class="node copy beat1">Trend</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
