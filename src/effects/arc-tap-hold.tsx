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
  @keyframes rollcue10 {
    6%,
    100% {
      translate: -16px 0;
      rotate: -120deg;
    }
    51%,
    68% {
      translate: 16px 0;
      rotate: 120deg;
    }
  }
  .cue1 {
    animation: rollcue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  @keyframes orbitcue20 {
    0% {
      transform: rotate(0) translateX(10px) rotate(0);
    }
    100% {
      transform: rotate(360deg) translateX(10px) rotate(-360deg);
    }
  }
  .cue2 {
    animation: orbitcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  @keyframes windcue30 {
    15% {
      rotate: -32deg;
      scale: 0.9;
    }
    56% {
      rotate: 390deg;
      scale: 1.2;
    }
    73%,
    100% {
      rotate: 360deg;
    }
  }
  .cue3 {
    animation: windcue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  @keyframes pulsecue40 {
    18%,
    44%,
    72% {
      filter: none;
    }
    32%,
    60% {
      filter: drop-shadow(0 0 6px var(--ink));
      scale: 1.12;
    }
  }
  .cue4 {
    animation: pulsecue40 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font-size: 12px;
    color: var(--dim);
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">
            <Icon name="copy" size={22} />
          </div>
          <div class="actor cue2">
            <Icon name="plus" size={22} />
          </div>
          <div class="actor cue3">
            <Icon name="edit" size={22} />
          </div>
        </div>
        <div class="strip">
          <div class="actor cue4">Hold</div>
        </div>
      </div>
    </section>
  )
}
