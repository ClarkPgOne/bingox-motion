import { Avatar, Icon } from '@bingox/ui'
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
  @keyframes dimcue10 {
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
  .cue1 {
    animation: dimcue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
  @keyframes flickcue20 {
    24% {
      translate: 0;
      opacity: 1;
    }
    54% {
      translate: 54px -14px;
      rotate: 26deg;
      opacity: 0;
    }
    56% {
      translate: -34px 0;
      rotate: -10deg;
      opacity: 0;
    }
    80% {
      translate: 0;
      opacity: 1;
    }
  }
  .cue2 {
    animation: flickcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  @keyframes erasecue30 {
    12%,
    96% {
      clip-path: inset(0);
    }
    55%,
    69% {
      clip-path: inset(0 0 0 100%);
    }
  }
  .cue3 i {
    background: linear-gradient(var(--ink), color-mix(in srgb, var(--ink), #8dfce3 46%));
    border-radius: 5px;
    transform-origin: center;
    animation: barscue3 calc(var(--d) * 0.5) ease-in-out calc(var(--d) * -0.035 * var(--n)) infinite;
  }
  @keyframes barscue3 {
    50% {
      scale: 1 0.26;
    }
  }
  .cue3 {
    animation: erasecue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    height: 44px;
    gap: 4px;
    align-items: center;
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" data-scrub="x" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">
            <Avatar name="Eli" size={32} />
          </div>
          <div class="actor cue2">
            <Icon name="close" size={22} />
          </div>
          <div class="actor cue3">
            <i style="--n:0;height:8px;width:8px" />
            <i style="--n:1;height:20px;width:8px" />
            <i style="--n:2;height:36px;width:8px" />
            <i style="--n:3;height:24px;width:8px" />
            <i style="--n:4;height:16px;width:8px" />
            <i style="--n:5;height:24px;width:8px" />
            <i style="--n:6;height:32px;width:8px" />
            <i style="--n:7;height:20px;width:8px" />
            <i style="--n:8;height:8px;width:8px" />
          </div>
        </div>
      </div>
    </section>
  )
}
