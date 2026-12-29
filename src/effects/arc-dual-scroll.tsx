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
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
  }
  .cue2 i {
    background: linear-gradient(var(--ink), color-mix(in srgb, var(--ink), #8dfce3 46%));
    border-radius: 5px;
    transform-origin: center;
    animation: barscue2 calc(var(--d) * 0.5) ease-in-out calc(var(--d) * -0.035 * var(--n)) infinite;
  }
  @keyframes barscue2 {
    50% {
      scale: 1 0.26;
    }
  }
  .cue2 {
    height: 44px;
    gap: 2px;
    align-items: center;
  }
  @keyframes risecue30 {
    0%,
    16%,
    100% {
      translate: 0 0;
    }
    28% {
      translate: 29px -22px;
    }
    42%,
    68% {
      translate: 0 -46px;
    }
    82% {
      translate: 29px -22px;
    }
  }
  .cue3 {
    animation: risecue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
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
        <Space vertical gap={9}>
          <div class="strip">
            <div class="actor cue1">News</div>
            <div class="actor cue2">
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
            <div class="actor cue3">Chats</div>
          </div>
        </Space>
      </div>
    </section>
  )
}
