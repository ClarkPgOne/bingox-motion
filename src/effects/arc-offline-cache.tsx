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
  @keyframes squashcue20 {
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
  .cue2 i {
    background: linear-gradient(var(--ink), color-mix(in srgb, var(--ink), #8dfce3 46%));
    border-radius: 5px;
    transform-origin: bottom;
    animation: barscue2 calc(var(--d) * 0.5) ease-in-out calc(var(--d) * -0.035 * var(--n)) infinite;
  }
  @keyframes barscue2 {
    50% {
      rotate: 30deg;
      translate: 4px -6px;
    }
  }
  .cue2 {
    animation: squashcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    height: 44px;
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
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">
            <Icon name="download" size={22} />
          </div>
          <div class="actor cue2">
            <i style="--n:0;height:28px;width:8px" />
            <i style="--n:1;height:28px;width:8px" />
            <i style="--n:2;height:28px;width:8px" />
            <i style="--n:3;height:28px;width:8px" />
            <i style="--n:4;height:28px;width:8px" />
            <i style="--n:5;height:28px;width:8px" />
          </div>
        </div>
        <div class="strip">
          <div class="actor cue3">
            <Tag dot tone="primary">
              Local
            </Tag>
          </div>
        </div>
      </div>
    </section>
  )
}
