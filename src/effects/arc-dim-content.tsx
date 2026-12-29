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
  @keyframes dimcue10 {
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
  .cue1 i {
    background: linear-gradient(var(--ink), color-mix(in srgb, var(--ink), #8dfce3 46%));
    border-radius: 0px;
    transform-origin: bottom;
    animation: barscue1 calc(var(--d) * 0.5) ease-in-out calc(var(--d) * -0.035 * var(--n)) infinite;
  }
  @keyframes barscue1 {
    50% {
      translate: 0 -6px;
    }
  }
  .cue1 {
    animation: dimcue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    height: 44px;
    gap: 2px;
    align-items: center;
  }
  @keyframes pulsecue20 {
    18%,
    44%,
    72% {
      filter: none;
    }
    32%,
    60% {
      filter: drop-shadow(0 0 6px var(--ink));
      scale: 1.12;
    }
  }
  .cue2 {
    animation: pulsecue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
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
  .cue3 {
    animation: drawcue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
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
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">
            <i style="--n:0;height:32px;width:1px" />
            <i style="--n:1;height:32px;width:4px" />
            <i style="--n:2;height:32px;width:2px" />
            <i style="--n:3;height:32px;width:1px" />
            <i style="--n:4;height:32px;width:4px" />
            <i style="--n:5;height:32px;width:2px" />
            <i style="--n:6;height:32px;width:1px" />
            <i style="--n:7;height:32px;width:4px" />
            <i style="--n:8;height:32px;width:2px" />
            <i style="--n:9;height:32px;width:1px" />
            <i style="--n:10;height:32px;width:4px" />
            <i style="--n:11;height:32px;width:2px" />
            <i style="--n:12;height:32px;width:1px" />
          </div>
          <div class="actor cue2">
            <Icon name="eye" size={22} />
          </div>
        </div>
        <div class="strip">
          <div class="actor cue3">Reveal</div>
        </div>
      </div>
    </section>
  )
}
