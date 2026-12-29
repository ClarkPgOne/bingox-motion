import { Icon, Tag } from '@bingox/ui'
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
  @keyframes flycue10 {
    0%,
    100% {
      translate: -38px 13px;
      rotate: -16deg;
      opacity: 0;
    }
    28% {
      translate: 4px -3px;
      rotate: 5deg;
    }
    40%,
    80% {
      translate: 0;
    }
  }
  .cue1 {
    animation: flycue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
  }
  @keyframes pincue20 {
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
  .cue2 {
    animation: pincue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
  }
  @keyframes snapcue30 {
    0%,
    9%,
    100% {
      translate: 26px -7px;
      rotate: 12deg;
    }
    36% {
      translate: -5px 3px;
      rotate: -5deg;
    }
    46%,
    74% {
      translate: 0;
      rotate: 0deg;
    }
  }
  .cue3 {
    animation: snapcue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
  }
  .cue4 {
    color: var(--inktext);
  }
  @keyframes unrollcue50 {
    0%,
    7%,
    100% {
      clip-path: inset(0 98% 0 0);
    }
    48%,
    83% {
      clip-path: inset(0);
    }
  }
  .cue5 {
    animation: unrollcue50 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">Ctrl</div>
          <div class="actor cue2">Shift</div>
          <div class="actor cue3">P</div>
        </div>
        <div class="strip">
          <div class="actor cue4">
            <Icon name="menu" size={22} />
          </div>
          <div class="actor cue5">
            <Tag dot tone="primary">
              Commands
            </Tag>
          </div>
        </div>
      </div>
    </section>
  )
}
