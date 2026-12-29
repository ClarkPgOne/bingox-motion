import { Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .stage .score {
    display: grid;
    position: relative;
    isolation: isolate;
    min-width: 192px;
    justify-items: center;
    gap: 9px;
    max-width: 338px;
    padding: 16px 20px;
    background: linear-gradient(145deg, var(--paper), var(--soft));
    border: 2px solid #ffffff55;
    border-radius: 24px;
    box-shadow:
      0 12px 25px #1e163b26,
      inset 0 -5px 0 #4856a821;
  }
  .strip,
  .actor {
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }
  .stage {
    --sky: color-mix(in srgb, var(--ink), #62efc2 50%);
    --aura: color-mix(in srgb, var(--ink), transparent 74%);
  }
  .stage::before {
    position: absolute;
    inset: 0;
    z-index: -1;
    content: '';
    background:
      radial-gradient(ellipse at 30% 62%, var(--aura), transparent 60%),
      radial-gradient(circle at 75% 30%, color-mix(in srgb, var(--sky), transparent 80%), transparent 45%);
    mask-image: radial-gradient(ellipse, #000 25%, transparent 72%);
  }
  .actor svg {
    filter: drop-shadow(0 2px 5px var(--aura));
  }
  .stage .score .strip {
    gap: 14px;
    min-height: 23px;
  }
  .stage .score > div:not(.strip) {
    align-items: center;
  }
  .actor {
    white-space: nowrap;
    flex: none;
    line-height: 1.25;
    font-variant-numeric: tabular-nums;
  }
  @keyframes turncue10 {
    0%,
    18%,
    100% {
      transform: perspective(350px) rotateX(0);
    }
    55%,
    80% {
      transform: perspective(350px) rotateX(360deg);
    }
  }
  .cue1 {
    animation: turncue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font-size: 25px;
    letter-spacing: -0.7px;
    font-weight: 760;
    color: var(--inktext);
  }
  @keyframes watercue20 {
    0%,
    100% {
      clip-path: inset(100% 0 0);
      translate: 0 5px;
    }
    50%,
    82% {
      clip-path: inset(0);
      translate: 0;
    }
  }
  .cue2 path {
    stroke-dasharray: 1;
    animation: tracecue2 var(--d) ease-in-out infinite;
  }
  @keyframes tracecue2 {
    0%,
    100% {
      stroke-dashoffset: 1;
    }
    48%,
    79% {
      stroke-dashoffset: 0;
    }
  }
  .cue2 {
    animation: watercue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
  .cue3 {
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
  }
  @keyframes zoomcue40 {
    10%,
    99% {
      scale: 0.76;
      opacity: 0.52;
    }
    50%,
    66% {
      scale: 1.1;
      filter: drop-shadow(0 0 6px var(--ink));
    }
  }
  .cue4 {
    animation: zoomcue40 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">1680</div>
          <div class="actor cue2">
            <svg width="88" height="44" viewBox="-2 -2 100 52">
              <path
                d="M0 43L12 25 26 33 40 8 52 18 65 7 80 29 96 3"
                pathLength="1"
                fill="none"
                stroke="var(--inktext)"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
        </div>
        <div class="strip">
          <div class="actor cue3">GOLD</div>
          <div class="actor cue4">
            <Tag dot tone="primary">
              Up
            </Tag>
          </div>
        </div>
      </div>
    </section>
  )
}
