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
  @keyframes buzzcue10 {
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
    animation: buzzcue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
  @keyframes dimcue20 {
    0%,
    100% {
      opacity: 1;
    }
    36%,
    63% {
      opacity: 0.28;
      filter: blur(2px);
      scale: 0.88;
    }
  }
  .cue2 {
    animation: dimcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  @keyframes scancue30 {
    0%,
    100% {
      clip-path: inset(0 75% 0 0);
    }
    40%,
    60% {
      clip-path: inset(0);
    }
    80% {
      clip-path: inset(0 0 0 75%);
    }
  }
  .cue3 i {
    background: linear-gradient(var(--ink), color-mix(in srgb, var(--ink), #8dfce3 46%));
    border-radius: 5px;
    transform-origin: bottom;
    animation: barscue3 calc(var(--d) * 0.5) ease-in-out calc(var(--d) * -0.035 * var(--n)) infinite;
  }
  @keyframes barscue3 {
    50% {
      transform: skewY(-32deg);
    }
  }
  .cue3 {
    animation: scancue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    height: 44px;
    gap: 4px;
    align-items: end;
  }
  .cue4 {
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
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
                d="M1 43L29 8 54 43M42 27L63 4 95 43Z"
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
            <Icon name="eye" size={22} />
          </div>
        </div>
        <div class="strip">
          <div class="actor cue3">
            <i style="--n:0;height:28px;width:8px" />
            <i style="--n:1;height:16px;width:8px" />
            <i style="--n:2;height:32px;width:8px" />
            <i style="--n:3;height:24px;width:8px" />
            <i style="--n:4;height:32px;width:8px" />
          </div>
          <div class="actor cue4">Retry</div>
        </div>
      </div>
    </section>
  )
}
