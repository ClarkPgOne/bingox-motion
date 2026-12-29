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
    border: 1px solid var(--border);
    border-radius: 20px;
    box-shadow: 0 14px 34px #14265822;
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
  @keyframes lockcue20 {
    0%,
    100% {
      scale: 1;
      outline: 2px solid transparent;
      outline-offset: 11px;
    }
    45%,
    67% {
      scale: 0.96;
      outline: 2px solid var(--ink);
      outline-offset: 3px;
      border-radius: 6px;
    }
  }
  .cue2 {
    animation: lockcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
  }
  @keyframes buzzcue30 {
    22%,
    54% {
      translate: 0;
    }
    29%,
    43% {
      translate: -5px 0;
      rotate: -10deg;
    }
    36%,
    50% {
      translate: 5px 0;
      rotate: 10deg;
    }
  }
  .cue3 {
    animation: buzzcue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  @keyframes flycue40 {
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
  .cue4 {
    animation: flycue40 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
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
      transform: translateY(57px);
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="score">
        <svg class="guide" viewBox="-160 -90 320 180">
          <path d="M-122 -48L-95 -33L-122 -17ZM-87 -33H16" />
        </svg>
        <div class="strip">
          <div class="actor cue1">
            <Icon name="code" size={22} />
          </div>
          <div class="actor cue2">Line 28</div>
        </div>
        <div class="strip">
          <div class="actor cue3">
            <Icon name="close" size={22} />
          </div>
          <div class="actor cue4">Missing</div>
        </div>
      </div>
    </section>
  )
}
