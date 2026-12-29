import { Icon, Avatar, Tag } from '@bingox/ui'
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
  @keyframes aperturecue10 {
    0%,
    100% {
      clip-path: circle(3% at center);
    }
    48%,
    80% {
      clip-path: circle(74% at center);
    }
  }
  .cue1 {
    animation: aperturecue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  @keyframes endcue20 {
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
  .cue2 {
    animation: endcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
  @keyframes startcue30 {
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
  .cue3 {
    animation: startcue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
  @keyframes stampcue40 {
    0%,
    20%,
    100% {
      scale: 1.65;
      opacity: 0;
      rotate: -29deg;
    }
    41% {
      scale: 0.84;
      opacity: 1;
    }
    52%,
    82% {
      scale: 1;
      rotate: -7deg;
    }
  }
  .cue4 {
    animation: stampcue40 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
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
      transform: scale(0.66, 1) rotate(12deg);
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" data-scrub="x" ref={prepareUI}>
      <div class="score">
        <svg class="guide" viewBox="-160 -90 320 180">
          <path d="M-75 -57Q-116 -12 -53 6Q73 12 89 -32Q101 -73 -75 -57ZM85 -25L117 -20L94 -49Z" />
        </svg>
        <div class="strip">
          <div class="actor cue1">
            <Icon name="expand" size={22} />
          </div>
          <div class="actor cue2">
            <Avatar name="Al" size={32} />
          </div>
          <div class="actor cue3">
            <Avatar name="Ty" size={32} />
          </div>
        </div>
        <div class="strip">
          <div class="actor cue4">
            <Tag dot tone="primary">
              Group
            </Tag>
          </div>
        </div>
      </div>
    </section>
  )
}
