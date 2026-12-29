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
  @keyframes leafcue10 {
    0%,
    100% {
      transform: perspective(220px) rotateY(-88deg);
      transform-origin: left;
    }
    31%,
    70% {
      transform: perspective(220px) rotateY(0);
      transform-origin: left;
    }
  }
  .cue1 {
    animation: leafcue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  .cue2 {
    font-weight: 660;
  }
  @keyframes drawcue30 {
    0%,
    100% {
      clip-path: polygon(0 0, 0 0, 0 0, 0 0);
    }
    57%,
    76% {
      clip-path: polygon(0 0, 200% 0, 100% 100%, 0 200%);
    }
  }
  .cue3 path {
    stroke-dasharray: 1;
    animation: tracecue3 var(--d) ease-in-out infinite;
  }
  @keyframes tracecue3 {
    0%,
    100% {
      stroke-dashoffset: 1;
    }
    48%,
    79% {
      stroke-dashoffset: 0;
    }
  }
  .cue3 {
    animation: drawcue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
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
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">
            <Icon name="book" size={22} />
          </div>
          <div class="actor cue2">Lesson 6</div>
        </div>
        <div class="strip">
          <div class="actor cue3">
            <svg width="88" height="44" viewBox="-2 -2 100 52">
              <path
                d="M1 40H20V26H48V32H70V12H96V3"
                pathLength="1"
                fill="none"
                stroke="var(--inktext)"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <div class="actor cue4">
            <Tag dot tone="primary">
              Next
            </Tag>
          </div>
        </div>
      </div>
    </section>
  )
}
