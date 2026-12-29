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
    border-left: 5px dashed var(--ink);
    border-radius: 7px;
    box-shadow: 0 12px 25px #1938691f;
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
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
  }
  .cue2 {
    color: var(--inktext);
  }
  @keyframes scancue30 {
    0%,
    100% {
      clip-path: inset(0 75% 0 0);
    }
    40%,
    60% {
      clip-path: inset(0);
    }
    80% {
      clip-path: inset(0 0 0 75%);
    }
  }
  .cue3 i {
    background: linear-gradient(var(--ink), color-mix(in srgb, var(--ink), #8dfce3 46%));
    border-radius: 0px;
    transform-origin: bottom;
    animation: barscue3 calc(var(--d) * 0.5) ease-in-out calc(var(--d) * -0.035 * var(--n)) infinite;
  }
  @keyframes barscue3 {
    50% {
      translate: 0 -6px;
    }
  }
  .cue3 {
    animation: scancue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    height: 44px;
    gap: 2px;
    align-items: center;
  }
  @keyframes coincue40 {
    0%,
    19%,
    100% {
      transform: perspective(260px) rotateY(0);
    }
    59%,
    76% {
      transform: perspective(260px) rotateY(360deg);
    }
  }
  .cue4 {
    animation: coincue40 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font-size: 25px;
    letter-spacing: -0.7px;
    font-weight: 760;
    color: var(--inktext);
  }
  @keyframes shinecue50 {
    5%,
    95% {
      filter: brightness(0.85);
    }
    48% {
      filter: brightness(1.3) saturate(1.6);
      box-shadow: 0 0 0 7px var(--soft);
      border-radius: 8px;
    }
  }
  .cue5 {
    animation: shinecue50 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">NOVA</div>
          <div class="actor cue2">
            <Icon name="external" size={22} />
          </div>
        </div>
        <div class="strip">
          <div class="actor cue3">
            <i style="--n:0;height:32px;width:1px" />
            <i style="--n:1;height:32px;width:4px" />
            <i style="--n:2;height:32px;width:2px" />
            <i style="--n:3;height:32px;width:1px" />
            <i style="--n:4;height:32px;width:4px" />
            <i style="--n:5;height:32px;width:2px" />
            <i style="--n:6;height:32px;width:1px" />
            <i style="--n:7;height:32px;width:4px" />
            <i style="--n:8;height:32px;width:2px" />
            <i style="--n:9;height:32px;width:1px" />
            <i style="--n:10;height:32px;width:4px" />
            <i style="--n:11;height:32px;width:2px" />
            <i style="--n:12;height:32px;width:1px" />
          </div>
          <div class="actor cue4">A1</div>
        </div>
        <div class="strip">
          <div class="actor cue5">
            <Tag dot tone="primary">
              Guest
            </Tag>
          </div>
        </div>
      </div>
    </section>
  )
}
