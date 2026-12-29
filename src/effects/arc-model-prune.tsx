import { Tag } from '@bingox/ui'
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
  .cue1 path {
    stroke-dasharray: 1;
    animation: tracecue1 var(--d) ease-in-out infinite;
  }
  @keyframes tracecue1 {
    0%,
    100% {
      stroke-dashoffset: 1;
    }
    48%,
    79% {
      stroke-dashoffset: 0;
    }
  }
  .cue1 {
    animation: erasecue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
  @keyframes shrinkcue20 {
    14%,
    91% {
      scale: 1 1;
    }
    48%,
    66% {
      scale: 0.06 0.82;
      border-radius: 50%;
      filter: blur(2px);
    }
  }
  .cue2 i {
    background: linear-gradient(var(--ink), color-mix(in srgb, var(--ink), #8dfce3 46%));
    border-radius: 5px;
    transform-origin: bottom;
    animation: barscue2 calc(var(--d) * 0.5) ease-in-out calc(var(--d) * -0.035 * var(--n)) infinite;
  }
  @keyframes barscue2 {
    50% {
      transform: skewY(-32deg);
    }
  }
  .cue2 {
    animation: shrinkcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    height: 44px;
    gap: 4px;
    align-items: end;
  }
  @keyframes zoomcue30 {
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
  .cue3 {
    animation: zoomcue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">
            <svg width="88" height="44" viewBox="-2 -2 100 52">
              <path
                d="M0 24H25V10H48V4H93M48 10V17H90M25 24V38H62V31H94M62 38V45H84"
                pathLength="1"
                fill="none"
                stroke="var(--inktext)"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <div class="actor cue2">
            <i style="--n:0;height:28px;width:8px" />
            <i style="--n:1;height:16px;width:8px" />
            <i style="--n:2;height:32px;width:8px" />
            <i style="--n:3;height:24px;width:8px" />
            <i style="--n:4;height:32px;width:8px" />
          </div>
        </div>
        <div class="strip">
          <div class="actor cue3">
            <Tag dot tone="primary">
              Slim
            </Tag>
          </div>
        </div>
      </div>
    </section>
  )
}
