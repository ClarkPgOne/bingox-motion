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
  .cue1 {
  }
  @keyframes tiltcue20 {
    0%,
    100% {
      transform: perspective(250px) rotateY(25deg) rotateZ(-4deg);
    }
    50% {
      transform: perspective(250px) rotateY(-25deg) rotateZ(5deg);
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
    animation: tiltcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
  .cue3 {
  }
  @keyframes drawcue40 {
    0%,
    100% {
      clip-path: polygon(0 0, 0 0, 0 0, 0 0);
    }
    57%,
    76% {
      clip-path: polygon(0 0, 200% 0, 100% 100%, 0 200%);
    }
  }
  .cue4 path {
    stroke-dasharray: 1;
    animation: tracecue4 var(--d) ease-in-out infinite;
  }
  @keyframes tracecue4 {
    0%,
    100% {
      stroke-dashoffset: 1;
    }
    48%,
    79% {
      stroke-dashoffset: 0;
    }
  }
  .cue4 {
    animation: drawcue40 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">
            <Tag dot tone="primary">
              Jun
            </Tag>
          </div>
          <div class="actor cue2">
            <svg width="88" height="44" viewBox="-2 -2 100 52">
              <path
                d="M0 44Q14 10 27 28T56 19Q68 0 75 14T96 3V47H0Z"
                pathLength="1"
                fill="var(--soft)"
                stroke="var(--inktext)"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
        </div>
        <div class="strip">
          <div class="actor cue3">
            <Tag dot tone="primary">
              Jul
            </Tag>
          </div>
          <div class="actor cue4">
            <svg width="88" height="44" viewBox="-2 -2 100 52">
              <path
                d="M1 24H17L23 15 28 31 37 3 45 45 53 12 61 31 69 20 78 24H95"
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
      </div>
    </section>
  )
}
