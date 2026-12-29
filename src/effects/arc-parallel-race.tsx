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
  @keyframes stepcue10 {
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
  .cue1 {
    animation: stepcue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    border-radius: 50%;
    background: var(--ink);
    width: 38px;
    height: 38px;
    color: white;
    font-weight: 700;
    box-shadow:
      inset 0 3px 6px #fff5,
      0 5px 12px #11287728;
  }
  .cue2 i {
    background: linear-gradient(var(--ink), color-mix(in srgb, var(--ink), #8dfce3 46%));
    border-radius: 5px;
    transform-origin: bottom;
    animation: barscue2 calc(var(--d) * 0.5) ease-in-out calc(var(--d) * -0.035 * var(--n)) infinite;
  }
  @keyframes barscue2 {
    50% {
      opacity: 0.15;
      scale: 0.6;
    }
  }
  .cue2 {
    height: 12px;
    gap: 4px;
    align-items: end;
  }
  @keyframes glidecue30 {
    0%,
    12%,
    100% {
      translate: -25px 0;
    }
    52%,
    75% {
      translate: 25px 0;
    }
  }
  .cue3 {
    animation: glidecue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    border-radius: 50%;
    background: var(--ink);
    width: 38px;
    height: 38px;
    color: white;
    font-weight: 700;
    box-shadow:
      inset 0 3px 6px #fff5,
      0 5px 12px #11287728;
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
  @keyframes vaultcue50 {
    0%,
    10%,
    100% {
      translate: -11px 0;
    }
    34% {
      translate: 0 -19px;
      rotate: 25deg;
    }
    60%,
    78% {
      translate: 11px 0;
    }
  }
  .cue5 {
    animation: vaultcue50 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">A</div>
          <div class="actor cue2">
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
        <div class="strip">
          <div class="actor cue3">B</div>
          <div class="actor cue4">
            <i style="--n:0;height:8px;width:8px" />
            <i style="--n:1;height:8px;width:8px" />
            <i style="--n:2;height:8px;width:8px" />
            <i style="--n:3;height:8px;width:8px" />
            <i style="--n:4;height:8px;width:8px" />
          </div>
        </div>
        <div class="strip">
          <div class="actor cue5">
            <Icon name="star" size={22} />
          </div>
        </div>
      </div>
    </section>
  )
}
