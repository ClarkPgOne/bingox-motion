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
  @keyframes marchcue10 {
    0%,
    100% {
      translate: -45px 0;
      opacity: 0;
    }
    22% {
      opacity: 1;
    }
    65% {
      translate: 22px 0;
      opacity: 1;
    }
    81% {
      translate: 45px 0;
      opacity: 0;
    }
  }
  .cue1 {
    animation: marchcue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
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
    border-radius: 0px;
    transform-origin: bottom;
    animation: barscue2 calc(var(--d) * 0.5) ease-in-out calc(var(--d) * -0.035 * var(--n)) infinite;
  }
  @keyframes barscue2 {
    50% {
      translate: 0 -6px;
    }
  }
  .cue2 {
    height: 44px;
    gap: 2px;
    align-items: center;
  }
  @keyframes buzzcue30 {
    22%,
    54% {
      translate: 0;
    }
    29%,
    43% {
      translate: -5px 0;
      rotate: -10deg;
    }
    36%,
    50% {
      translate: 5px 0;
      rotate: 10deg;
    }
  }
  .cue3 {
    animation: buzzcue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
  }
  .cue4 i {
    background: linear-gradient(var(--ink), color-mix(in srgb, var(--ink), #8dfce3 46%));
    border-radius: 5px;
    transform-origin: center;
    animation: barscue4 calc(var(--d) * 0.5) ease-in-out calc(var(--d) * -0.035 * var(--n)) infinite;
  }
  @keyframes barscue4 {
    50% {
      translate: 0 -9px;
      scale: 1.4;
    }
  }
  .cue4 {
    height: 12px;
    gap: 4px;
    align-items: end;
  }
  @keyframes stampcue50 {
    0%,
    20%,
    100% {
      scale: 1.65;
      opacity: 0;
      rotate: -29deg;
    }
    41% {
      scale: 0.84;
      opacity: 1;
    }
    52%,
    82% {
      scale: 1;
      rotate: -7deg;
    }
  }
  .cue5 {
    animation: stampcue50 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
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
            <div class="actor cue1">INFO</div>
            <div class="actor cue2">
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
          </div>
          <div class="strip">
            <div class="actor cue3">WARN</div>
            <div class="actor cue4">
              <i style="--n:0;height:8px;width:8px" />
              <i style="--n:1;height:8px;width:8px" />
              <i style="--n:2;height:8px;width:8px" />
              <i style="--n:3;height:8px;width:8px" />
              <i style="--n:4;height:8px;width:8px" />
            </div>
          </div>
          <div class="strip">
            <div class="actor cue5">DONE</div>
          </div>
        </Space>
      </div>
    </section>
  )
}
