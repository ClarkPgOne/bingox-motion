import { Space } from '@bingox/ui'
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
  @keyframes tapcue10 {
    15%,
    45%,
    85% {
      scale: 1;
    }
    29%,
    70% {
      scale: 0.86;
      filter: brightness(0.82);
      translate: 0 3px;
    }
  }
  .cue1 {
    animation: tapcue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    border-radius: 50%;
    background: var(--ink);
    width: 38px;
    height: 38px;
    color: white;
    font-weight: 700;
    box-shadow:
      inset 0 3px 6px #fff5,
      0 5px 12px #11287728;
  }
  @keyframes springcue20 {
    18% {
      scale: 1;
    }
    29% {
      scale: 1.09 0.64;
    }
    40% {
      scale: 0.85 1.23;
      translate: 0 -8px;
    }
    52% {
      scale: 1.08 0.88;
    }
    68% {
      scale: 1;
      translate: 0;
    }
  }
  .cue2 {
    animation: springcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    border-radius: 50%;
    background: var(--ink);
    width: 38px;
    height: 38px;
    color: white;
    font-weight: 700;
    box-shadow:
      inset 0 3px 6px #fff5,
      0 5px 12px #11287728;
  }
  @keyframes pulsecue30 {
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
  .cue3 {
    animation: pulsecue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    border-radius: 50%;
    background: var(--ink);
    width: 38px;
    height: 38px;
    color: white;
    font-weight: 700;
    box-shadow:
      inset 0 3px 6px #fff5,
      0 5px 12px #11287728;
  }
  @keyframes marchcue40 {
    0%,
    100% {
      translate: -45px 0;
      opacity: 0;
    }
    22% {
      opacity: 1;
    }
    65% {
      translate: 22px 0;
      opacity: 1;
    }
    81% {
      translate: 45px 0;
      opacity: 0;
    }
  }
  .cue4 i {
    background: linear-gradient(var(--ink), color-mix(in srgb, var(--ink), #8dfce3 46%));
    border-radius: 5px;
    transform-origin: center;
    animation: barscue4 calc(var(--d) * 0.5) ease-in-out calc(var(--d) * -0.035 * var(--n)) infinite;
  }
  @keyframes barscue4 {
    50% {
      translate: 0 -9px;
      scale: 1.4;
    }
  }
  .cue4 {
    animation: marchcue40 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    height: 12px;
    gap: 4px;
    align-items: end;
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" data-scrub="x" ref={prepareUI}>
      <div class="score">
        <Space vertical gap={9}>
          <div class="strip">
            <div class="actor cue1">1</div>
            <div class="actor cue2">2</div>
            <div class="actor cue3">3</div>
          </div>
          <div class="strip">
            <div class="actor cue4">
              <i style="--n:0;height:8px;width:8px" />
              <i style="--n:1;height:8px;width:8px" />
              <i style="--n:2;height:8px;width:8px" />
              <i style="--n:3;height:8px;width:8px" />
              <i style="--n:4;height:8px;width:8px" />
            </div>
          </div>
        </Space>
      </div>
    </section>
  )
}
