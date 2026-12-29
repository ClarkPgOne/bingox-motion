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
  .cue1 {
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
  @keyframes unrollcue20 {
    0%,
    7%,
    100% {
      clip-path: inset(0 98% 0 0);
    }
    48%,
    83% {
      clip-path: inset(0);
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
    animation: unrollcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    height: 12px;
    gap: 4px;
    align-items: end;
  }
  @keyframes rollcue30 {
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
  .cue3 {
    animation: rollcue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  .cue4 {
    font-size: 12px;
    color: var(--dim);
  }
  @keyframes zoomcue50 {
    10%,
    99% {
      scale: 0.76;
      opacity: 0.52;
    }
    50%,
    66% {
      scale: 1.1;
      filter: drop-shadow(0 0 6px var(--ink));
    }
  }
  .cue5 {
    animation: zoomcue50 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">0</div>
          <div class="actor cue2">
            <i style="--n:0;height:12px;width:128px" />
          </div>
          <div class="actor cue3">
            <Icon name="star" size={22} />
          </div>
        </div>
        <div class="strip">
          <div class="actor cue4">Goal</div>
          <div class="actor cue5">
            <Tag dot tone="primary">
              80%
            </Tag>
          </div>
        </div>
      </div>
    </section>
  )
}
