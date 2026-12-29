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
  .cue1 {
    color: var(--inktext);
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
    color: white;
    background: linear-gradient(125deg, var(--ink), color-mix(in srgb, var(--ink), #121742 40%));
    font-size: 16px;
    border-radius: 10px;
    min-width: 32px;
    padding: 6px 10px;
    font-weight: 700;
    box-shadow: 0 5px 10px #284daf33;
  }
  @keyframes foldcue30 {
    0%,
    8%,
    100% {
      transform: perspective(240px) rotateX(-88deg);
      transform-origin: top;
    }
    38%,
    76% {
      transform: perspective(240px) rotateX(0);
      transform-origin: top;
    }
  }
  .cue3 {
    animation: foldcue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  @keyframes leafcue40 {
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
  .cue4 {
    animation: leafcue40 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">
            <Icon name="edit" size={22} />
          </div>
          <div class="actor cue2">Write</div>
          <div class="actor cue3">
            <Icon name="copy" size={22} />
          </div>
          <div class="actor cue4">
            <Icon name="external" size={22} />
          </div>
        </div>
      </div>
    </section>
  )
}
