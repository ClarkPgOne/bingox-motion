import { Icon } from '@bingox/ui'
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
    background: var(--paper);
    border: 2px solid var(--fg);
    border-radius: 15px;
    box-shadow: 6px 6px 0 var(--ink);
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
  @keyframes glidecue10 {
    0%,
    12%,
    100% {
      translate: -25px 0;
    }
    52%,
    75% {
      translate: 25px 0;
    }
  }
  .cue1 path {
    stroke-dasharray: 1;
    animation: tracecue1 var(--d) ease-in-out infinite;
  }
  @keyframes tracecue1 {
    0%,
    100% {
      stroke-dashoffset: 1;
    }
    48%,
    79% {
      stroke-dashoffset: 0;
    }
  }
  .cue1 {
    animation: glidecue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
  @keyframes stretchcue20 {
    10%,
    95% {
      scale: 0.65 1.12;
    }
    47% {
      scale: 1.14 0.86;
      transform: skewX(10deg);
    }
    70% {
      scale: 1;
    }
  }
  .cue2 {
    animation: stretchcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font-size: 25px;
    letter-spacing: -0.7px;
    font-weight: 760;
    color: var(--inktext);
  }
  .cue3 {
    color: var(--inktext);
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">
            <svg width="88" height="44" viewBox="-2 -2 100 52">
              <path
                d="M3 13H93V35H3ZM10 13V24M20 13V18M30 13V24M40 13V18M50 13V24M60 13V18M70 13V24M80 13V18"
                pathLength="1"
                fill="none"
                stroke="var(--inktext)"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <div class="actor cue2">12cm</div>
          <div class="actor cue3">
            <Icon name="edit" size={22} />
          </div>
        </div>
      </div>
    </section>
  )
}
