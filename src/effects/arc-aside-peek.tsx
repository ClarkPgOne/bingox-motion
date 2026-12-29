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
  @keyframes startcue10 {
    0%,
    16%,
    100% {
      translate: 0 0;
    }
    50%,
    72% {
      translate: -42px 0;
    }
  }
  .cue1 {
    animation: startcue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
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
  @keyframes leafcue30 {
    0%,
    100% {
      transform: perspective(220px) rotateY(-88deg);
      transform-origin: left;
    }
    31%,
    70% {
      transform: perspective(220px) rotateY(0);
      transform-origin: left;
    }
  }
  .cue3 {
    animation: leafcue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
  }
  @keyframes driftcue40 {
    0%,
    100% {
      opacity: 0.1;
      transform: translateY(16px) scale(0.8);
    }
    42%,
    72% {
      opacity: 1;
      transform: none;
    }
  }
  .cue4 i {
    background: linear-gradient(var(--ink), color-mix(in srgb, var(--ink), #8dfce3 46%));
    border-radius: 5px;
    transform-origin: center;
    animation: barscue4 calc(var(--d) * 0.5) ease-in-out calc(var(--d) * -0.035 * var(--n)) infinite;
  }
  @keyframes barscue4 {
    50% {
      scale: 1 0.26;
    }
  }
  .cue4 {
    animation: driftcue40 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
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
          <div class="actor cue1">Feed</div>
          <div class="actor cue2">
            <Icon name="right" size={22} />
          </div>
        </div>
        <div class="strip">
          <div class="actor cue3">Panel</div>
          <div class="actor cue4">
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
