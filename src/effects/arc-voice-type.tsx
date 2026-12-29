import { Icon } from '@bingox/ui'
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
  @keyframes pulsecue10 {
    18%,
    44%,
    72% {
      filter: none;
    }
    32%,
    60% {
      filter: drop-shadow(0 0 6px var(--ink));
      scale: 1.12;
    }
  }
  .cue1 i {
    background: linear-gradient(var(--ink), color-mix(in srgb, var(--ink), #8dfce3 46%));
    border-radius: 5px;
    transform-origin: center;
    animation: barscue1 calc(var(--d) * 0.5) ease-in-out calc(var(--d) * -0.035 * var(--n)) infinite;
  }
  @keyframes barscue1 {
    50% {
      scale: 1 0.26;
    }
  }
  .cue1 {
    animation: pulsecue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    height: 44px;
    gap: 2px;
    align-items: center;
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
    color: var(--inktext);
  }
  @keyframes unrollcue30 {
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
  .cue3 {
    animation: unrollcue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">
            <i style="--n:0;height:12px;width:8px" />
            <i style="--n:1;height:24px;width:8px" />
            <i style="--n:2;height:8px;width:8px" />
            <i style="--n:3;height:28px;width:8px" />
            <i style="--n:4;height:36px;width:8px" />
            <i style="--n:5;height:20px;width:8px" />
            <i style="--n:6;height:8px;width:8px" />
            <i style="--n:7;height:32px;width:8px" />
            <i style="--n:8;height:24px;width:8px" />
            <i style="--n:9;height:28px;width:8px" />
            <i style="--n:10;height:12px;width:8px" />
            <i style="--n:11;height:16px;width:8px" />
            <i style="--n:12;height:8px;width:8px" />
            <i style="--n:13;height:12px;width:8px" />
            <i style="--n:14;height:20px;width:8px" />
          </div>
          <div class="actor cue2">
            <Icon name="message" size={22} />
          </div>
        </div>
        <div class="strip">
          <div class="actor cue3">Hello team</div>
        </div>
      </div>
    </section>
  )
}
