import { Icon, Tag } from '@bingox/ui'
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
  @keyframes vaultcue10 {
    0%,
    10%,
    100% {
      translate: -11px 0;
    }
    34% {
      translate: 0 -19px;
      rotate: 25deg;
    }
    60%,
    78% {
      translate: 11px 0;
    }
  }
  .cue1 {
    animation: vaultcue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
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
  .cue2 {
    color: var(--inktext);
  }
  @keyframes springcue30 {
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
  .cue3 {
    animation: springcue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font-size: 25px;
    letter-spacing: -0.7px;
    font-weight: 760;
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
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">$</div>
          <div class="actor cue2">
            <Icon name="plus" size={22} />
          </div>
          <div class="actor cue3">15</div>
        </div>
        <div class="strip">
          <div class="actor cue4">
            <Tag dot tone="primary">
              Cashback
            </Tag>
          </div>
        </div>
      </div>
    </section>
  )
}
