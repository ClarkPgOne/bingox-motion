import { Space } from '@bingox/ui'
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
  @keyframes tiltcue10 {
    0%,
    100% {
      transform: perspective(250px) rotateY(25deg) rotateZ(-4deg);
    }
    50% {
      transform: perspective(250px) rotateY(-25deg) rotateZ(5deg);
    }
  }
  .cue1 i {
    background: linear-gradient(var(--ink), color-mix(in srgb, var(--ink), #8dfce3 46%));
    border-radius: 5px;
    transform-origin: bottom;
    animation: barscue1 calc(var(--d) * 0.5) ease-in-out calc(var(--d) * -0.035 * var(--n)) infinite;
  }
  @keyframes barscue1 {
    50% {
      transform: skewY(-32deg);
    }
  }
  .cue1 {
    animation: tiltcue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    height: 44px;
    gap: 4px;
    align-items: end;
  }
  @keyframes unrollcue20 {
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
    animation: unrollcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
  @keyframes flycue30 {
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
  .cue3 {
    animation: flycue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font-size: 25px;
    letter-spacing: -0.7px;
    font-weight: 760;
    color: var(--inktext);
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="score">
        <Space vertical gap={9}>
          <div class="strip">
            <div class="actor cue1">
              <i style="--n:0;height:28px;width:8px" />
              <i style="--n:1;height:16px;width:8px" />
              <i style="--n:2;height:32px;width:8px" />
              <i style="--n:3;height:24px;width:8px" />
              <i style="--n:4;height:32px;width:8px" />
            </div>
            <div class="actor cue2">
              <svg width="88" height="44" viewBox="-2 -2 100 52">
                <path
                  d="M1 8H29C55 8 40 24 58 24H95M1 40H29C55 40 40 24 58 24"
                  pathLength="1"
                  fill="none"
                  stroke="var(--inktext)"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
            <div class="actor cue3">400</div>
          </div>
        </Space>
      </div>
    </section>
  )
}
