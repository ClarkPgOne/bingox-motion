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
    border: 1px solid var(--border);
    border-radius: 20px;
    box-shadow: 0 14px 34px #14265822;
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
  @keyframes swapcue10 {
    0%,
    16%,
    100% {
      translate: 0 0;
    }
    28% {
      translate: -29px 22px;
    }
    42%,
    68% {
      translate: 0 46px;
    }
    82% {
      translate: -29px 22px;
    }
  }
  .cue1 {
    animation: swapcue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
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
    color: var(--inktext);
  }
  @keyframes swapcue30 {
    0%,
    16%,
    100% {
      translate: 0 0;
    }
    28% {
      translate: -29px 22px;
    }
    42%,
    68% {
      translate: 0 46px;
    }
    82% {
      translate: -29px 22px;
    }
  }
  .cue3 {
    animation: swapcue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  @keyframes erasecue40 {
    12%,
    96% {
      clip-path: inset(0);
    }
    55%,
    69% {
      clip-path: inset(0 0 0 100%);
    }
  }
  .cue4 i {
    background: linear-gradient(var(--ink), color-mix(in srgb, var(--ink), #8dfce3 46%));
    border-radius: 5px;
    transform-origin: bottom;
    animation: barscue4 calc(var(--d) * 0.5) ease-in-out calc(var(--d) * -0.035 * var(--n)) infinite;
  }
  @keyframes barscue4 {
    50% {
      scale: 0.06 1;
      transform-origin: left;
    }
  }
  .cue4 {
    animation: erasecue40 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    height: 12px;
    gap: 4px;
    align-items: end;
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" data-scrub="y" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">
            <Icon name="down" size={22} />
          </div>
          <div class="actor cue2">
            <Icon name="eye" size={22} />
          </div>
          <div class="actor cue3">
            <Icon name="down" size={22} />
          </div>
        </div>
        <div class="strip">
          <div class="actor cue4">
            <i style="--n:0;height:12px;width:128px" />
          </div>
        </div>
      </div>
    </section>
  )
}
