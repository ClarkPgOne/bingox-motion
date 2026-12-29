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
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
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
      scale: 1 0.26;
    }
  }
  .cue2 {
    animation: squashcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    height: 44px;
    gap: 4px;
    align-items: end;
  }
  .cue3 {
    color: var(--inktext);
  }
  @keyframes springcue40 {
    18% {
      scale: 1;
    }
    29% {
      scale: 1.09 0.64;
    }
    40% {
      scale: 0.85 1.23;
      translate: 0 -8px;
    }
    52% {
      scale: 1.08 0.88;
    }
    68% {
      scale: 1;
      translate: 0;
    }
  }
  .cue4 {
    animation: springcue40 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">4MB</div>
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
        </div>
        <div class="strip">
          <div class="actor cue3">
            <Icon name="download" size={22} />
          </div>
          <div class="actor cue4">
            <Tag dot tone="primary">
              380KB
            </Tag>
          </div>
        </div>
      </div>
    </section>
  )
}
