import { Icon, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .stage .score {
    display: grid;
    position: relative;
    isolation: isolate;
    min-width: 120px;
    justify-items: center;
    gap: 9px;
    max-width: 338px;
    padding: 16px 20px;
    padding: 6px;
    background: none;
    font-size: 17px;
    filter: drop-shadow(0 5px 10px var(--aura));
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
  @keyframes zoomcue10 {
    10%,
    99% {
      scale: 0.76;
      opacity: 0.52;
    }
    50%,
    66% {
      scale: 1.1;
      filter: drop-shadow(0 0 6px var(--ink));
    }
  }
  .cue1 {
    animation: zoomcue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  @keyframes snapcue20 {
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
  .cue2 {
    animation: snapcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
  @keyframes rotatecue30 {
    10% {
      rotate: 0deg;
    }
    38% {
      rotate: 90deg;
    }
    64% {
      rotate: 90deg;
    }
    90% {
      rotate: 0deg;
    }
  }
  .cue3 {
    animation: rotatecue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
  }
  @keyframes unrollcue40 {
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
  .cue4 i {
    background: linear-gradient(var(--ink), color-mix(in srgb, var(--ink), #8dfce3 46%));
    border-radius: 5px;
    transform-origin: bottom;
    animation: barscue4 calc(var(--d) * 0.5) ease-in-out calc(var(--d) * -0.035 * var(--n)) infinite;
  }
  @keyframes barscue4 {
    50% {
      opacity: 0.15;
      scale: 0.6;
    }
  }
  .cue4 {
    animation: unrollcue40 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    height: 12px;
    gap: 4px;
    align-items: end;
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
      transform: scale(1.28);
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="score">
        <svg class="guide" viewBox="-160 -90 320 180">
          <path d="M-28 -43A42 42 0 1 1 44 -18M67 -20A59 59 0 0 0 -35 -57" />
        </svg>
        <div class="strip">
          <div class="actor cue1">
            <Icon name="download" size={22} />
          </div>
          <div class="actor cue2">
            <Tag dot tone="primary">
              New
            </Tag>
          </div>
        </div>
        <div class="strip">
          <div class="actor cue3">v3</div>
          <div class="actor cue4">
            <i style="--n:0;height:16px;width:8px" />
            <i style="--n:1;height:16px;width:8px" />
            <i style="--n:2;height:16px;width:8px" />
            <i style="--n:3;height:16px;width:8px" />
            <i style="--n:4;height:16px;width:8px" />
            <i style="--n:5;height:16px;width:8px" />
            <i style="--n:6;height:16px;width:8px" />
            <i style="--n:7;height:16px;width:8px" />
          </div>
        </div>
      </div>
    </section>
  )
}
