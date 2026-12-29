import { Space } from '@bingox/ui'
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
    gap: 32px;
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
  @keyframes endcue10 {
    0%,
    16%,
    100% {
      translate: 0 0;
    }
    50%,
    72% {
      translate: 14px 0;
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
    animation: endcue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    height: 44px;
    gap: 4px;
    align-items: center;
  }
  @keyframes clampcue20 {
    10%,
    100% {
      clip-path: inset(0 0 round 6px);
    }
    35%,
    55% {
      clip-path: inset(0 36% round 26px);
      filter: saturate(2);
    }
  }
  .cue2 i {
    background: linear-gradient(var(--ink), color-mix(in srgb, var(--ink), #8dfce3 46%));
    border-radius: 5px;
    transform-origin: center;
    animation: barscue2 calc(var(--d) * 0.5) ease-in-out calc(var(--d) * -0.035 * var(--n)) infinite;
  }
  @keyframes barscue2 {
    50% {
      translate: 0 -9px;
      scale: 1.4;
    }
  }
  .cue2 {
    animation: clampcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    height: 12px;
    gap: 4px;
    align-items: end;
  }
  @keyframes startcue30 {
    0%,
    16%,
    100% {
      translate: 0 0;
    }
    50%,
    72% {
      translate: -14px 0;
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
      scale: 1 0.26;
    }
  }
  .cue3 {
    animation: startcue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    height: 44px;
    gap: 4px;
    align-items: end;
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" data-scrub="x" ref={prepareUI}>
      <div class="score">
        <Space vertical gap={9}>
          <div class="strip">
            <div class="actor cue1">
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
            <div class="actor cue2">
              <i style="--n:0;height:8px;width:8px" />
              <i style="--n:1;height:8px;width:8px" />
              <i style="--n:2;height:8px;width:8px" />
              <i style="--n:3;height:8px;width:8px" />
              <i style="--n:4;height:8px;width:8px" />
            </div>
            <div class="actor cue3">
              <i style="--n:0;height:20px;width:8px" />
              <i style="--n:1;height:8px;width:8px" />
              <i style="--n:2;height:36px;width:8px" />
              <i style="--n:3;height:20px;width:8px" />
              <i style="--n:4;height:24px;width:8px" />
              <i style="--n:5;height:12px;width:8px" />
              <i style="--n:6;height:4px;width:8px" />
              <i style="--n:7;height:32px;width:8px" />
              <i style="--n:8;height:16px;width:8px" />
              <i style="--n:9;height:24px;width:8px" />
            </div>
          </div>
        </Space>
      </div>
    </section>
  )
}
