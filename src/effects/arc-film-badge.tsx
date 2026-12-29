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
    border: 2px solid var(--fg);
    border-radius: 15px;
    box-shadow: 6px 6px 0 var(--ink);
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
  @keyframes spincue10 {
    0% {
      rotate: 0deg;
    }
    100% {
      rotate: 360deg;
    }
  }
  .cue1 {
    animation: spincue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  .cue2 {
    font-weight: 660;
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
  @keyframes clampcue40 {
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
  .cue4 i {
    background: linear-gradient(var(--ink), color-mix(in srgb, var(--ink), #8dfce3 46%));
    border-radius: 0px;
    transform-origin: bottom;
    animation: barscue4 calc(var(--d) * 0.5) ease-in-out calc(var(--d) * -0.035 * var(--n)) infinite;
  }
  @keyframes barscue4 {
    50% {
      translate: 0 -6px;
    }
  }
  .cue4 {
    animation: clampcue40 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    height: 44px;
    gap: 2px;
    align-items: center;
  }
  @keyframes pincue50 {
    10%,
    100% {
      translate: 0 -19px;
      opacity: 0;
    }
    34% {
      translate: 0 4px;
      scale: 1.18 0.72;
    }
    45% {
      translate: 0 -3px;
    }
    55%,
    80% {
      translate: 0;
      scale: 1;
    }
  }
  .cue5 {
    animation: pincue50 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font-size: 25px;
    letter-spacing: -0.7px;
    font-weight: 760;
    color: var(--inktext);
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">
            <Icon name="star" size={22} />
          </div>
          <div class="actor cue2">Premiere</div>
        </div>
        <div class="strip">
          <div class="actor cue3">ROW F</div>
          <div class="actor cue4">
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
          <div class="actor cue5">07</div>
        </div>
      </div>
    </section>
  )
}
