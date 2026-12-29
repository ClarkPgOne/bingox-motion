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
  .cue1 {
    color: var(--inktext);
  }
  @keyframes flycue20 {
    0%,
    100% {
      translate: -38px 13px;
      rotate: -16deg;
      opacity: 0;
    }
    28% {
      translate: 4px -3px;
      rotate: 5deg;
    }
    40%,
    80% {
      translate: 0;
    }
  }
  .cue2 {
    animation: flycue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
  }
  .cue3 {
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
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
  }
  @keyframes foldcue50 {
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
  .cue5 {
    animation: foldcue50 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">
            <Icon name="menu" size={22} />
          </div>
          <div class="actor cue2">Studio</div>
          <div class="actor cue3">
            <Icon name="right" size={22} />
          </div>
        </div>
        <div class="strip">
          <div class="actor cue4">Audio</div>
          <div class="actor cue5">Clips</div>
        </div>
      </div>
    </section>
  )
}
