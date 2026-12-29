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
    border-radius: 100px;
    box-shadow:
      0 0 0 5px #9a99ff33,
      0 15px 30px #1a20551c;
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
  @keyframes aperturecue10 {
    0%,
    100% {
      clip-path: circle(3% at center);
    }
    48%,
    80% {
      clip-path: circle(74% at center);
    }
  }
  .cue1 {
    animation: aperturecue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  @keyframes dimcue20 {
    0%,
    100% {
      opacity: 1;
    }
    36%,
    63% {
      opacity: 0.28;
      filter: blur(2px);
      scale: 0.88;
    }
  }
  .cue2 {
    animation: dimcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
  }
  @keyframes shrinkcue30 {
    14%,
    91% {
      scale: 1 1;
    }
    48%,
    66% {
      scale: 0.06 0.82;
      border-radius: 50%;
      filter: blur(2px);
    }
  }
  .cue3 {
    animation: shrinkcue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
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
      transform: translateY(-43px);
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" data-scrub="x" ref={prepareUI}>
      <div class="score">
        <svg class="guide" viewBox="-160 -90 320 180">
          <path d="M-103 8L-82 71L0 84L82 71L103 8V26L0 104L-103 26Z" />
        </svg>
        <div class="strip">
          <div class="actor cue1">
            <Icon name="moon" size={22} />
          </div>
          <div class="actor cue2">Sleep</div>
          <div class="actor cue3">
            <Icon name="eye" size={22} />
          </div>
        </div>
      </div>
    </section>
  )
}
