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
  @keyframes flickcue10 {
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
  .cue1 {
    animation: flickcue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  @keyframes shrinkcue20 {
    14%,
    91% {
      scale: 1 1;
    }
    48%,
    66% {
      scale: 0.06 0.82;
      border-radius: 50%;
      filter: blur(2px);
    }
  }
  .cue2 i {
    background: linear-gradient(var(--ink), color-mix(in srgb, var(--ink), #8dfce3 46%));
    border-radius: 5px;
    transform-origin: bottom;
    animation: barscue2 calc(var(--d) * 0.5) ease-in-out calc(var(--d) * -0.035 * var(--n)) infinite;
  }
  @keyframes barscue2 {
    50% {
      scale: 0.06 1;
      transform-origin: left;
    }
  }
  .cue2 {
    animation: shrinkcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    height: 12px;
    gap: 4px;
    align-items: end;
  }
  @keyframes lockcue30 {
    0%,
    100% {
      scale: 1;
      outline: 2px solid transparent;
      outline-offset: 11px;
    }
    45%,
    67% {
      scale: 0.96;
      outline: 2px solid var(--ink);
      outline-offset: 3px;
      border-radius: 6px;
    }
  }
  .cue3 {
    animation: lockcue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  @keyframes dimcue40 {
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
  .cue4 {
    animation: dimcue40 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">
            <Icon name="bolt" size={22} />
          </div>
          <div class="actor cue2">
            <i style="--n:0;height:12px;width:128px" />
          </div>
          <div class="actor cue3">
            <Icon name="close" size={22} />
          </div>
        </div>
        <div class="strip">
          <div class="actor cue4">
            <Tag dot tone="primary">
              Open
            </Tag>
          </div>
        </div>
      </div>
    </section>
  )
}
