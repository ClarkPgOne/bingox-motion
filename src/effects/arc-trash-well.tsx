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
    background: linear-gradient(145deg, var(--paper), var(--soft));
    border: 2px solid #ffffff55;
    border-radius: 24px;
    box-shadow:
      0 12px 25px #1e163b26,
      inset 0 -5px 0 #4856a821;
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
  @keyframes dropcue10 {
    12% {
      translate: 0 -6px;
    }
    44% {
      translate: 0 12px;
      opacity: 1;
    }
    62% {
      translate: 0 23px;
      opacity: 0;
    }
    64% {
      translate: 0 -22px;
      opacity: 0;
    }
    82% {
      translate: 0;
      opacity: 1;
    }
  }
  .cue1 {
    animation: dropcue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  @keyframes shinecue20 {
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
  .cue2 {
    animation: shinecue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  @keyframes squashcue30 {
    0%,
    100% {
      scale: 1;
    }
    41% {
      scale: 1.03 0.25;
      filter: blur(1px);
    }
    65% {
      scale: 0.96 1.13;
    }
  }
  .cue3 i {
    background: linear-gradient(var(--ink), color-mix(in srgb, var(--ink), #8dfce3 46%));
    border-radius: 5px;
    transform-origin: bottom;
    animation: barscue3 calc(var(--d) * 0.5) ease-in-out calc(var(--d) * -0.035 * var(--n)) infinite;
  }
  @keyframes barscue3 {
    50% {
      rotate: 30deg;
      translate: 4px -6px;
    }
  }
  .cue3 {
    animation: squashcue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    height: 44px;
    gap: 4px;
    align-items: end;
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" data-scrub="y" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">
            <Icon name="box" size={22} />
          </div>
        </div>
        <div class="strip">
          <div class="actor cue2">
            <Icon name="down" size={22} />
          </div>
        </div>
        <div class="strip">
          <div class="actor cue3">
            <i style="--n:0;height:28px;width:8px" />
            <i style="--n:1;height:28px;width:8px" />
            <i style="--n:2;height:28px;width:8px" />
            <i style="--n:3;height:28px;width:8px" />
            <i style="--n:4;height:28px;width:8px" />
            <i style="--n:5;height:28px;width:8px" />
          </div>
        </div>
      </div>
    </section>
  )
}
