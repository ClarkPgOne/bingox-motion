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
  @keyframes stepcue20 {
    0%,
    100% {
      translate: -24px 5px;
    }
    26% {
      translate: -12px -5px;
    }
    36% {
      translate: 0 5px;
    }
    56% {
      translate: 12px -5px;
    }
    68%,
    84% {
      translate: 24px 5px;
    }
  }
  .cue2 {
    animation: stepcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  .cue3 {
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
  }
  @keyframes squashcue40 {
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
  .cue4 {
    animation: squashcue40 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font-size: 25px;
    letter-spacing: -0.7px;
    font-weight: 760;
    color: var(--inktext);
  }
  @keyframes watercue50 {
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
  .cue5 i {
    background: linear-gradient(var(--ink), color-mix(in srgb, var(--ink), #8dfce3 46%));
    border-radius: 5px;
    transform-origin: bottom;
    animation: barscue5 calc(var(--d) * 0.5) ease-in-out calc(var(--d) * -0.035 * var(--n)) infinite;
  }
  @keyframes barscue5 {
    50% {
      opacity: 0.15;
      scale: 0.6;
    }
  }
  .cue5 {
    animation: watercue50 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    height: 12px;
    gap: 4px;
    align-items: end;
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">Metro</div>
          <div class="actor cue2">
            <Icon name="arrow" size={22} />
          </div>
          <div class="actor cue3">West</div>
        </div>
        <div class="strip">
          <div class="actor cue4">4</div>
          <div class="actor cue5">
            <i style="--n:0;height:16px;width:8px" />
            <i style="--n:1;height:16px;width:8px" />
            <i style="--n:2;height:16px;width:8px" />
            <i style="--n:3;height:16px;width:8px" />
            <i style="--n:4;height:16px;width:8px" />
            <i style="--n:5;height:16px;width:8px" />
            <i style="--n:6;height:16px;width:8px" />
            <i style="--n:7;height:16px;width:8px" />
          </div>
        </div>
      </div>
    </section>
  )
}
