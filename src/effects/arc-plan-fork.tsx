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
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
  }
  @keyframes foldcue20 {
    0%,
    8%,
    100% {
      transform: perspective(240px) rotateX(-88deg);
      transform-origin: top;
    }
    38%,
    76% {
      transform: perspective(240px) rotateX(0);
      transform-origin: top;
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
    animation: foldcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
  .cue3 {
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
  }
  @keyframes zoomcue40 {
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
  .cue4 i {
    background: linear-gradient(var(--ink), color-mix(in srgb, var(--ink), #8dfce3 46%));
    border-radius: 5px;
    transform-origin: bottom;
    animation: barscue4 calc(var(--d) * 0.5) ease-in-out calc(var(--d) * -0.035 * var(--n)) infinite;
  }
  @keyframes barscue4 {
    50% {
      rotate: 30deg;
      translate: 4px -6px;
    }
  }
  .cue4 {
    animation: zoomcue40 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    height: 44px;
    gap: 4px;
    align-items: end;
  }
  @keyframes windcue50 {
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
  .cue5 {
    animation: windcue50 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">Plan</div>
          <div class="actor cue2">
            <svg width="88" height="44" viewBox="-2 -2 100 52">
              <path
                d="M1 8H24C47 8 49 40 76 40H95M1 40H24C47 40 49 8 76 8H95"
                pathLength="1"
                fill="none"
                stroke="var(--inktext)"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <div class="actor cue3">Tool</div>
        </div>
        <div class="strip">
          <div class="actor cue4">
            <i style="--n:0;height:28px;width:8px" />
            <i style="--n:1;height:28px;width:8px" />
            <i style="--n:2;height:28px;width:8px" />
            <i style="--n:3;height:28px;width:8px" />
            <i style="--n:4;height:28px;width:8px" />
            <i style="--n:5;height:28px;width:8px" />
          </div>
          <div class="actor cue5">
            <Icon name="settings" size={22} />
          </div>
        </div>
      </div>
    </section>
  )
}
