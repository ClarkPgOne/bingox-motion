import { Tag, Icon } from '@bingox/ui'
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
  @keyframes splitcue10 {
    12%,
    90% {
      letter-spacing: 0;
    }
    44%,
    64% {
      letter-spacing: 3px;
      filter: blur(0.55px);
      color: var(--inktext);
    }
  }
  .cue1 {
    animation: splitcue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font-size: 25px;
    letter-spacing: -0.7px;
    font-weight: 760;
    color: var(--inktext);
  }
  @keyframes rollcue20 {
    6%,
    100% {
      translate: -16px 0;
      rotate: -120deg;
    }
    51%,
    68% {
      translate: 16px 0;
      rotate: 120deg;
    }
  }
  .cue2 {
    animation: rollcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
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
  }
  @keyframes tapcue40 {
    15%,
    45%,
    85% {
      scale: 1;
    }
    29%,
    70% {
      scale: 0.86;
      filter: brightness(0.82);
      translate: 0 3px;
    }
  }
  .cue4 {
    animation: tapcue40 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">Aa</div>
          <div class="actor cue2">174</div>
        </div>
        <div class="strip">
          <div class="actor cue3">
            <Tag dot tone="primary">
              Font
            </Tag>
          </div>
          <div class="actor cue4">
            <Icon name="eye" size={22} />
          </div>
        </div>
      </div>
    </section>
  )
}
