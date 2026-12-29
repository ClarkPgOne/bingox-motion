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
    color: var(--inktext);
  }
  @keyframes clampcue20 {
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
  .cue2 {
    animation: clampcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
  }
  @keyframes vaultcue30 {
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
  .cue3 {
    animation: vaultcue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: white;
    background: linear-gradient(125deg, var(--ink), color-mix(in srgb, var(--ink), #121742 40%));
    font-size: 16px;
    border-radius: 10px;
    min-width: 32px;
    padding: 6px 10px;
    font-weight: 700;
    box-shadow: 0 5px 10px #284daf33;
  }
  @keyframes flarecue40 {
    0%,
    100% {
      filter: blur(7px);
      scale: 0.2;
      opacity: 0;
    }
    34%,
    70% {
      filter: none;
      scale: 1;
      opacity: 1;
    }
  }
  .cue4 {
    animation: flarecue40 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">
            <Icon name="grid" size={22} />
          </div>
          <div class="actor cue2">Missing</div>
          <div class="actor cue3">▣</div>
          <div class="actor cue4">
            <Icon name="check" size={22} />
          </div>
        </div>
      </div>
    </section>
  )
}
