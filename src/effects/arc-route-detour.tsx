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
  @keyframes wavecue20 {
    0%,
    100% {
      translate: 0 3px;
      rotate: -6deg;
    }
    31% {
      translate: 6px -9px;
      rotate: 4deg;
    }
    66% {
      translate: -3px 0;
      rotate: 7deg;
    }
  }
  .cue2 path {
    stroke-dasharray: 1;
    animation: tracecue2 var(--d) ease-in-out infinite;
  }
  @keyframes tracecue2 {
    0%,
    100% {
      stroke-dashoffset: 1;
    }
    48%,
    79% {
      stroke-dashoffset: 0;
    }
  }
  .cue2 {
    animation: wavecue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
  .cue3 {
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
  @keyframes rollcue40 {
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
  .cue4 {
    animation: rollcue40 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  @keyframes flarecue50 {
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
  .cue5 {
    animation: flarecue50 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">A</div>
          <div class="actor cue2">
            <svg width="88" height="44" viewBox="-2 -2 100 52">
              <path
                d="M2 44C10 -9 86 -9 94 44"
                pathLength="1"
                fill="none"
                stroke="var(--inktext)"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <div class="actor cue3">B</div>
        </div>
        <div class="strip">
          <div class="actor cue4">
            <Icon name="compass" size={22} />
          </div>
          <div class="actor cue5">
            <Tag dot tone="primary">
              Detour
            </Tag>
          </div>
        </div>
      </div>
    </section>
  )
}
