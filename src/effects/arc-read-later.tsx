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
    border-top: 9px solid var(--ink);
    border-radius: 12px;
    box-shadow: 0 12px 30px #1a20552c;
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
  @keyframes swingcue10 {
    0%,
    100% {
      rotate: -19deg;
      transform-origin: center top;
    }
    50% {
      rotate: 19deg;
      transform-origin: center top;
    }
  }
  .cue1 {
    animation: swingcue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  .cue2 {
  }
  @keyframes dropcue30 {
    12% {
      translate: 0 -6px;
    }
    44% {
      translate: 0 12px;
      opacity: 1;
    }
    62% {
      translate: 0 23px;
      opacity: 0;
    }
    64% {
      translate: 0 -22px;
      opacity: 0;
    }
    82% {
      translate: 0;
      opacity: 1;
    }
  }
  .cue3 {
    animation: dropcue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
  }
  @keyframes leafcue40 {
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
  .cue4 {
    animation: leafcue40 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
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
      transform: translateY(37px);
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="score">
        <svg class="guide" viewBox="-160 -90 320 180">
          <path d="M53 -68H84V-2L68 -13L53 -2Z" />
        </svg>
        <div class="strip">
          <div class="actor cue1">
            <Icon name="moon" size={22} />
          </div>
          <div class="actor cue2">
            <Tag dot tone="primary">
              Later
            </Tag>
          </div>
        </div>
        <div class="strip">
          <div class="actor cue3">Chapter 5</div>
          <div class="actor cue4">
            <Icon name="book" size={22} />
          </div>
        </div>
      </div>
    </section>
  )
}
