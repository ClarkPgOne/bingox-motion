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
    border-radius: 8px;
    box-shadow:
      0 7px 0 -2px var(--soft),
      0 13px 0 -4px var(--ink),
      0 20px 35px #2222;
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
  @keyframes zoomcue10 {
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
    animation: zoomcue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
  @keyframes driftcue20 {
    0%,
    100% {
      opacity: 0.1;
      transform: translateY(16px) scale(0.8);
    }
    42%,
    72% {
      opacity: 1;
      transform: none;
    }
  }
  .cue2 {
    animation: driftcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
  }
  @keyframes dropcue30 {
    12% {
      translate: 0 -6px;
    }
    44% {
      translate: 0 12px;
      opacity: 1;
    }
    62% {
      translate: 0 23px;
      opacity: 0;
    }
    64% {
      translate: 0 -22px;
      opacity: 0;
    }
    82% {
      translate: 0;
      opacity: 1;
    }
  }
  .cue3 {
    animation: dropcue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" data-scrub="y" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">
            <svg width="88" height="44" viewBox="-2 -2 100 52">
              <path
                d="M1 43L29 8 54 43M42 27L63 4 95 43Z"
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
          <div class="actor cue2">Studio</div>
          <div class="actor cue3">
            <Icon name="down" size={22} />
          </div>
        </div>
      </div>
    </section>
  )
}
