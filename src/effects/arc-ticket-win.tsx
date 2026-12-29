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
  @keyframes aperturecue20 {
    0%,
    100% {
      clip-path: circle(3% at center);
    }
    48%,
    80% {
      clip-path: circle(74% at center);
    }
  }
  .cue2 {
    animation: aperturecue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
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
  @keyframes watercue40 {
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
  .cue4 {
    animation: watercue40 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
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
          <div class="actor cue2">WIN</div>
          <div class="actor cue3">
            <Icon name="star" size={22} />
          </div>
        </div>
        <div class="strip">
          <div class="actor cue4">
            <Tag dot tone="primary">
              Claim
            </Tag>
          </div>
        </div>
      </div>
    </section>
  )
}
