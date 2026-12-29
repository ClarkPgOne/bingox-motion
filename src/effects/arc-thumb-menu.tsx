import { Icon } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .stage .score {
    display: grid;
    position: relative;
    isolation: isolate;
    min-width: 120px;
    justify-items: center;
    gap: 9px;
    max-width: 338px;
    padding: 16px 20px;
    padding: 6px;
    background: none;
    font-size: 17px;
    filter: drop-shadow(0 5px 10px var(--aura));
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
  @keyframes swingcue10 {
    0%,
    100% {
      rotate: -19deg;
      transform-origin: center top;
    }
    50% {
      rotate: 19deg;
      transform-origin: center top;
    }
  }
  .cue1 {
    animation: swingcue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  @keyframes dialcue20 {
    0%,
    12%,
    100% {
      rotate: -85deg;
    }
    60%,
    77% {
      rotate: 88deg;
    }
  }
  .cue2 {
    animation: dialcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  @keyframes wavecue30 {
    0%,
    100% {
      translate: 0 3px;
      rotate: -6deg;
    }
    31% {
      translate: 6px -9px;
      rotate: 4deg;
    }
    66% {
      translate: -3px 0;
      rotate: 7deg;
    }
  }
  .cue3 {
    animation: wavecue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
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
      transform: rotate(-32deg);
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" data-scrub="x" ref={prepareUI}>
      <div class="score">
        <svg class="guide" viewBox="-160 -90 320 180">
          <path d="M-95 17A100 100 0 0 1 95 17L81 22A88 88 0 0 0 -81 22ZM0 -54V-31" />
        </svg>
        <div class="strip">
          <div class="actor cue1">
            <Icon name="sun" size={22} />
          </div>
          <div class="actor cue2">
            <Icon name="menu" size={22} />
          </div>
          <div class="actor cue3">
            <Icon name="moon" size={22} />
          </div>
        </div>
      </div>
    </section>
  )
}
