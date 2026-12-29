import { Tag, Icon } from '@bingox/ui'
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
    border-radius: 13px;
    box-shadow: 0 0 0 1px var(--border);
    background-image: radial-gradient(#7f91c333 0.9px, transparent 1px);
    background-size: 10px 10px;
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
  .cue1 i {
    background: linear-gradient(var(--ink), color-mix(in srgb, var(--ink), #8dfce3 46%));
    border-radius: 5px;
    transform-origin: bottom;
    animation: barscue1 calc(var(--d) * 0.5) ease-in-out calc(var(--d) * -0.035 * var(--n)) infinite;
  }
  @keyframes barscue1 {
    50% {
      transform: skewY(-32deg);
    }
  }
  .cue1 {
    animation: dimcue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    height: 44px;
    gap: 4px;
    align-items: end;
  }
  @keyframes zoomcue20 {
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
  .cue2 i {
    background: linear-gradient(var(--ink), color-mix(in srgb, var(--ink), #8dfce3 46%));
    border-radius: 5px;
    transform-origin: bottom;
    animation: barscue2 calc(var(--d) * 0.5) ease-in-out calc(var(--d) * -0.035 * var(--n)) infinite;
  }
  @keyframes barscue2 {
    50% {
      scale: 1 0.26;
    }
  }
  .cue2 {
    animation: zoomcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    height: 44px;
    gap: 4px;
    align-items: end;
  }
  @keyframes dimcue30 {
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
  .cue3 i {
    background: linear-gradient(var(--ink), color-mix(in srgb, var(--ink), #8dfce3 46%));
    border-radius: 5px;
    transform-origin: bottom;
    animation: barscue3 calc(var(--d) * 0.5) ease-in-out calc(var(--d) * -0.035 * var(--n)) infinite;
  }
  @keyframes barscue3 {
    50% {
      transform: skewY(-32deg);
    }
  }
  .cue3 {
    animation: dimcue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    height: 44px;
    gap: 4px;
    align-items: end;
  }
  .cue4 {
  }
  .cue5 {
    color: var(--inktext);
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">
            <i style="--n:0;height:28px;width:8px" />
            <i style="--n:1;height:16px;width:8px" />
            <i style="--n:2;height:32px;width:8px" />
            <i style="--n:3;height:24px;width:8px" />
            <i style="--n:4;height:32px;width:8px" />
          </div>
          <div class="actor cue2">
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
          <div class="actor cue3">
            <i style="--n:0;height:28px;width:8px" />
            <i style="--n:1;height:16px;width:8px" />
            <i style="--n:2;height:32px;width:8px" />
            <i style="--n:3;height:24px;width:8px" />
            <i style="--n:4;height:32px;width:8px" />
          </div>
        </div>
        <div class="strip">
          <div class="actor cue4">
            <Tag dot tone="primary">
              Focus
            </Tag>
          </div>
          <div class="actor cue5">
            <Icon name="eye" size={22} />
          </div>
        </div>
      </div>
    </section>
  )
}
