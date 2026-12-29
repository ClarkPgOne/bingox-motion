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
    gap: 32px;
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
      translate: -14px 0;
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
  @keyframes rollcue20 {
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
  .cue2 {
    animation: rollcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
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
  @keyframes endcue30 {
    0%,
    16%,
    100% {
      translate: 0 0;
    }
    50%,
    72% {
      translate: 14px 0;
    }
  }
  .cue3 {
    animation: endcue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
  }
  @keyframes drawcue40 {
    0%,
    100% {
      clip-path: polygon(0 0, 0 0, 0 0, 0 0);
    }
    57%,
    76% {
      clip-path: polygon(0 0, 200% 0, 100% 100%, 0 200%);
    }
  }
  .cue4 {
    animation: drawcue40 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">Gate</div>
          <div class="actor cue2">OK</div>
          <div class="actor cue3">Gate</div>
        </div>
        <div class="strip">
          <div class="actor cue4">
            <Icon name="check" size={22} />
          </div>
        </div>
      </div>
    </section>
  )
}
