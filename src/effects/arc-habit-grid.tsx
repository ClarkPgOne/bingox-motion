import { Icon, Tag } from '@bingox/ui'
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
  @keyframes tapcue10 {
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
  .cue1 {
    animation: tapcue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    border-radius: 50%;
    background: var(--ink);
    width: 38px;
    height: 38px;
    color: white;
    font-weight: 700;
    box-shadow:
      inset 0 3px 6px #fff5,
      0 5px 12px #11287728;
  }
  @keyframes springcue20 {
    18% {
      scale: 1;
    }
    29% {
      scale: 1.09 0.64;
    }
    40% {
      scale: 0.85 1.23;
      translate: 0 -8px;
    }
    52% {
      scale: 1.08 0.88;
    }
    68% {
      scale: 1;
      translate: 0;
    }
  }
  .cue2 {
    animation: springcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    border-radius: 50%;
    background: var(--ink);
    width: 38px;
    height: 38px;
    color: white;
    font-weight: 700;
    box-shadow:
      inset 0 3px 6px #fff5,
      0 5px 12px #11287728;
  }
  @keyframes shinecue30 {
    5%,
    95% {
      filter: brightness(0.85);
    }
    48% {
      filter: brightness(1.3) saturate(1.6);
      box-shadow: 0 0 0 7px var(--soft);
      border-radius: 8px;
    }
  }
  .cue3 {
    animation: shinecue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    border-radius: 50%;
    background: var(--ink);
    width: 38px;
    height: 38px;
    color: white;
    font-weight: 700;
    box-shadow:
      inset 0 3px 6px #fff5,
      0 5px 12px #11287728;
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
    color: var(--inktext);
  }
  .cue5 {
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">M</div>
          <div class="actor cue2">T</div>
          <div class="actor cue3">W</div>
        </div>
        <div class="strip">
          <div class="actor cue4">
            <Icon name="check" size={22} />
          </div>
          <div class="actor cue5">
            <Tag dot tone="primary">
              Week 3
            </Tag>
          </div>
        </div>
      </div>
    </section>
  )
}
