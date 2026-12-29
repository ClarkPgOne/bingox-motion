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
    border-top: 9px solid var(--ink);
    border-radius: 12px;
    box-shadow: 0 12px 30px #1a20552c;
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
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
  }
  @keyframes leafcue20 {
    0%,
    100% {
      transform: perspective(220px) rotateY(-88deg);
      transform-origin: left;
    }
    31%,
    70% {
      transform: perspective(220px) rotateY(0);
      transform-origin: left;
    }
  }
  .cue2 {
    animation: leafcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
  }
  @keyframes rotatecue30 {
    10% {
      rotate: 0deg;
    }
    38% {
      rotate: 90deg;
    }
    64% {
      rotate: 90deg;
    }
    90% {
      rotate: 0deg;
    }
  }
  .cue3 {
    animation: rotatecue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  .guide {
    position: absolute;
    top: 50%;
    left: 50%;
    margin: -90px -160px;
    width: 320px;
    height: 180px;
    z-index: -1;
    overflow: visible;
    fill: var(--aura);
    stroke: var(--inktext);
    stroke-width: 4;
    stroke-linecap: round;
    stroke-linejoin: round;
    opacity: 0.68;
    animation: guide var(--d) var(--ease) infinite;
  }
  @keyframes guide {
    0%,
    100% {
      transform: none;
    }
    53%,
    68% {
      transform: translateX(-34px);
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="score">
        <svg class="guide" viewBox="-160 -90 320 180">
          <path d="M-91 2H111V42H46L64 28M46 42L64 53" />
        </svg>
        <div class="strip">
          <div class="actor cue1">return</div>
        </div>
        <div class="strip">
          <div class="actor cue2">value</div>
          <div class="actor cue3">
            <Icon name="right" size={22} />
          </div>
        </div>
      </div>
    </section>
  )
}
