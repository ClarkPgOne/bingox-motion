import { Checkbox } from '@bingox/ui'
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
  @keyframes erasecue10 {
    12%,
    96% {
      clip-path: inset(0);
    }
    55%,
    69% {
      clip-path: inset(0 0 0 100%);
    }
  }
  .cue1 {
    animation: erasecue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
  @keyframes drawcue20 {
    0%,
    100% {
      clip-path: polygon(0 0, 0 0, 0 0, 0 0);
    }
    57%,
    76% {
      clip-path: polygon(0 0, 200% 0, 100% 100%, 0 200%);
    }
  }
  .cue2 {
    animation: drawcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
  @keyframes pincue30 {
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
  .cue3 {
    animation: pincue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">
            <Checkbox defaultValue={true}>Draft</Checkbox>
          </div>
        </div>
        <div class="strip">
          <div class="actor cue2">
            <Checkbox defaultValue={true}>Record</Checkbox>
          </div>
        </div>
        <div class="strip">
          <div class="actor cue3">
            <Checkbox defaultValue={true}>Export</Checkbox>
          </div>
        </div>
      </div>
    </section>
  )
}
