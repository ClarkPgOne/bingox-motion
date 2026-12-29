import { Icon } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .stage .score {
    display: grid;
    position: relative;
    isolation: isolate;
    min-width: 120px;
    justify-items: center;
    gap: 9px;
    max-width: 338px;
    padding: 16px 20px;
    padding: 6px;
    background: none;
    font-size: 17px;
    filter: drop-shadow(0 5px 10px var(--aura));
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
  @keyframes pincue10 {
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
  .cue1 {
    animation: pincue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: white;
    background: linear-gradient(125deg, var(--ink), color-mix(in srgb, var(--ink), #121742 40%));
    font-size: 16px;
    border-radius: 10px;
    min-width: 32px;
    padding: 6px 10px;
    font-weight: 700;
    box-shadow: 0 5px 10px #284daf33;
  }
  @keyframes bobcue20 {
    0%,
    100% {
      translate: 0 4px;
    }
    50% {
      translate: 0 -7px;
      filter: drop-shadow(0 8px 5px #4c51c655);
    }
  }
  .cue2 {
    animation: bobcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  @keyframes stretchcue30 {
    10%,
    95% {
      scale: 0.65 1.12;
    }
    47% {
      scale: 1.14 0.86;
      transform: skewX(10deg);
    }
    70% {
      scale: 1;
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
      scale: 0.06 1;
      transform-origin: left;
    }
  }
  .cue3 {
    animation: stretchcue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    height: 12px;
    gap: 4px;
    align-items: end;
  }
  .guide {
    position: absolute;
    top: 50%;
    left: 50%;
    margin: -90px -160px;
    width: 320px;
    height: 180px;
    z-index: -1;
    overflow: visible;
    fill: var(--aura);
    stroke: var(--inktext);
    stroke-width: 4;
    stroke-linecap: round;
    stroke-linejoin: round;
    opacity: 0.68;
    animation: guide var(--d) var(--ease) infinite;
  }
  @keyframes guide {
    0%,
    100% {
      transform: none;
    }
    53%,
    68% {
      transform: translateY(-25px);
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="score">
        <svg class="guide" viewBox="-160 -90 320 180">
          <path d="M-72 49H72M0 49V-32M-46 0L0 -31L46 0" />
        </svg>
        <div class="strip">
          <div class="actor cue1">Size 12</div>
        </div>
        <div class="strip">
          <div class="actor cue2">
            <Icon name="down" size={22} />
          </div>
        </div>
        <div class="strip">
          <div class="actor cue3">
            <i style="--n:0;height:12px;width:128px" />
          </div>
        </div>
      </div>
    </section>
  )
}
