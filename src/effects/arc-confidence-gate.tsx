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
    border: 2px solid var(--fg);
    border-radius: 15px;
    box-shadow: 6px 6px 0 var(--ink);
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
  @keyframes turncue10 {
    0%,
    18%,
    100% {
      transform: perspective(350px) rotateX(0);
    }
    55%,
    80% {
      transform: perspective(350px) rotateX(360deg);
    }
  }
  .cue1 {
    animation: turncue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font-size: 25px;
    letter-spacing: -0.7px;
    font-weight: 760;
    color: var(--inktext);
  }
  .cue2 {
    color: var(--inktext);
  }
  @keyframes flarecue30 {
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
  .cue3 {
    animation: flarecue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  .cue4 {
  }
  @keyframes stretchcue50 {
    10%,
    95% {
      scale: 0.65 1.12;
    }
    47% {
      scale: 1.14 0.86;
      transform: skewX(10deg);
    }
    70% {
      scale: 1;
    }
  }
  .cue5 i {
    background: linear-gradient(var(--ink), color-mix(in srgb, var(--ink), #8dfce3 46%));
    border-radius: 5px;
    transform-origin: bottom;
    animation: barscue5 calc(var(--d) * 0.5) ease-in-out calc(var(--d) * -0.035 * var(--n)) infinite;
  }
  @keyframes barscue5 {
    50% {
      scale: 0.06 1;
      transform-origin: left;
    }
  }
  .cue5 {
    animation: stretchcue50 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    height: 12px;
    gap: 4px;
    align-items: end;
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">89%</div>
          <div class="actor cue2">
            <Icon name="right" size={22} />
          </div>
          <div class="actor cue3">
            <Icon name="check" size={22} />
          </div>
        </div>
        <div class="strip">
          <div class="actor cue4">
            <Tag dot tone="primary">
              Verify
            </Tag>
          </div>
          <div class="actor cue5">
            <i style="--n:0;height:12px;width:128px" />
          </div>
        </div>
      </div>
    </section>
  )
}
