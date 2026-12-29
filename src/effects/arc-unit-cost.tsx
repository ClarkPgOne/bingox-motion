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
  @keyframes coincue20 {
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
  .cue2 {
    animation: coincue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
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
  @keyframes tapcue40 {
    15%,
    45%,
    85% {
      scale: 1;
    }
    29%,
    70% {
      scale: 0.86;
      filter: brightness(0.82);
      translate: 0 3px;
    }
  }
  .cue4 {
    animation: tapcue40 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font-size: 25px;
    letter-spacing: -0.7px;
    font-weight: 760;
    color: var(--inktext);
  }
  .cue5 i {
    background: linear-gradient(var(--ink), color-mix(in srgb, var(--ink), #8dfce3 46%));
    border-radius: 5px;
    transform-origin: center;
    animation: barscue5 calc(var(--d) * 0.5) ease-in-out calc(var(--d) * -0.035 * var(--n)) infinite;
  }
  @keyframes barscue5 {
    50% {
      translate: 0 -9px;
      scale: 1.4;
    }
  }
  .cue5 {
    height: 12px;
    gap: 4px;
    align-items: end;
  }
  @keyframes turncue60 {
    0%,
    18%,
    100% {
      transform: perspective(350px) rotateX(0);
    }
    55%,
    80% {
      transform: perspective(350px) rotateX(360deg);
    }
  }
  .cue6 {
    animation: turncue60 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font-size: 25px;
    letter-spacing: -0.7px;
    font-weight: 760;
    color: var(--inktext);
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">Cost</div>
          <div class="actor cue2">
            <Icon name="close" size={22} />
          </div>
          <div class="actor cue3">Qty</div>
        </div>
        <div class="strip">
          <div class="actor cue4">24</div>
          <div class="actor cue5">
            <i style="--n:0;height:8px;width:8px" />
            <i style="--n:1;height:8px;width:8px" />
            <i style="--n:2;height:8px;width:8px" />
            <i style="--n:3;height:8px;width:8px" />
            <i style="--n:4;height:8px;width:8px" />
          </div>
          <div class="actor cue6">6</div>
        </div>
      </div>
    </section>
  )
}
