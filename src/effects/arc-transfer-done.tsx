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
  .cue1 {
    animation: glidecue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  .cue2 {
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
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
    font-size: 25px;
    letter-spacing: -0.7px;
    font-weight: 760;
    color: var(--inktext);
  }
  @keyframes stampcue40 {
    0%,
    20%,
    100% {
      scale: 1.65;
      opacity: 0;
      rotate: -29deg;
    }
    41% {
      scale: 0.84;
      opacity: 1;
    }
    52%,
    82% {
      scale: 1;
      rotate: -7deg;
    }
  }
  .cue4 {
    animation: stampcue40 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">
            <Icon name="arrow" size={22} />
          </div>
          <div class="actor cue2">Sent</div>
        </div>
        <div class="strip">
          <div class="actor cue3">880</div>
          <div class="actor cue4">
            <Icon name="success" size={22} />
          </div>
        </div>
      </div>
    </section>
  )
}
