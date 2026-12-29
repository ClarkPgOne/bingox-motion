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
  @keyframes watercue10 {
    0%,
    100% {
      clip-path: inset(100% 0 0);
      translate: 0 5px;
    }
    50%,
    82% {
      clip-path: inset(0);
      translate: 0;
    }
  }
  .cue1 i {
    background: linear-gradient(var(--ink), color-mix(in srgb, var(--ink), #8dfce3 46%));
    border-radius: 5px;
    transform-origin: bottom;
    animation: barscue1 calc(var(--d) * 0.5) ease-in-out calc(var(--d) * -0.035 * var(--n)) infinite;
  }
  @keyframes barscue1 {
    50% {
      transform: perspective(180px) rotateX(130deg);
    }
  }
  .cue1 {
    animation: watercue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    height: 44px;
    gap: 4px;
    align-items: end;
  }
  @keyframes spincue20 {
    0% {
      rotate: 0deg;
    }
    100% {
      rotate: 360deg;
    }
  }
  .cue2 {
    animation: spincue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  @keyframes drawcue30 {
    0%,
    100% {
      clip-path: polygon(0 0, 0 0, 0 0, 0 0);
    }
    57%,
    76% {
      clip-path: polygon(0 0, 200% 0, 100% 100%, 0 200%);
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
    animation: drawcue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    height: 44px;
    gap: 2px;
    align-items: center;
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">
            <i style="--n:0;height:32px;width:24px" />
            <i style="--n:1;height:32px;width:24px" />
            <i style="--n:2;height:32px;width:24px" />
            <i style="--n:3;height:32px;width:24px" />
          </div>
          <div class="actor cue2">
            <Icon name="bolt" size={22} />
          </div>
          <div class="actor cue3">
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
        </div>
      </div>
    </section>
  )
}
