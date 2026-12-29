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
    border-left: 5px dashed var(--ink);
    border-radius: 7px;
    box-shadow: 0 12px 25px #1938691f;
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
  @keyframes leafcue10 {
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
  .cue1 {
    animation: leafcue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  @keyframes turncue20 {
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
  .cue2 {
    animation: turncue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
  }
  @keyframes marchcue30 {
    0%,
    100% {
      translate: -45px 0;
      opacity: 0;
    }
    22% {
      opacity: 1;
    }
    65% {
      translate: 22px 0;
      opacity: 1;
    }
    81% {
      translate: 45px 0;
      opacity: 0;
    }
  }
  .cue3 {
    animation: marchcue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  @keyframes pincue40 {
    10%,
    100% {
      translate: 0 -19px;
      opacity: 0;
    }
    34% {
      translate: 0 4px;
      scale: 1.18 0.72;
    }
    45% {
      translate: 0 -3px;
    }
    55%,
    80% {
      translate: 0;
      scale: 1;
    }
  }
  .cue4 {
    animation: pincue40 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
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
      transform: scaleX(-1);
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="score">
        <svg class="guide" viewBox="-160 -90 320 180">
          <path d="M-101 45V-48Q-49 -61 0 -36Q49 -61 101 -48V45Q53 30 0 50Q-53 30 -101 45Z" />
        </svg>
        <div class="strip">
          <div class="actor cue1">
            <Icon name="book" size={22} />
          </div>
          <div class="actor cue2">p17</div>
          <div class="actor cue3">
            <Icon name="arrow" size={22} />
          </div>
          <div class="actor cue4">p58</div>
        </div>
      </div>
    </section>
  )
}
