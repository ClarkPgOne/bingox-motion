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
  @keyframes tiltcue10 {
    0%,
    100% {
      transform: perspective(250px) rotateY(25deg) rotateZ(-4deg);
    }
    50% {
      transform: perspective(250px) rotateY(-25deg) rotateZ(5deg);
    }
  }
  .cue1 {
    animation: tiltcue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: white;
    background: linear-gradient(125deg, var(--ink), color-mix(in srgb, var(--ink), #121742 40%));
    font-size: 16px;
    border-radius: 10px;
    min-width: 32px;
    padding: 6px 10px;
    font-weight: 700;
    box-shadow: 0 5px 10px #284daf33;
  }
  @keyframes zoomcue20 {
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
  .cue2 {
    animation: zoomcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font:
      600 13px/1.4 ui-monospace,
      monospace;
    letter-spacing: 0.15px;
    padding: 6px 10px;
    background: var(--soft);
    color: var(--inktext);
    border-radius: 7px;
  }
  @keyframes coincue30 {
    0%,
    19%,
    100% {
      transform: perspective(260px) rotateY(0);
    }
    59%,
    76% {
      transform: perspective(260px) rotateY(360deg);
    }
  }
  .cue3 {
    animation: coincue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: white;
    background: linear-gradient(125deg, var(--ink), color-mix(in srgb, var(--ink), #121742 40%));
    font-size: 16px;
    border-radius: 10px;
    min-width: 32px;
    padding: 6px 10px;
    font-weight: 700;
    box-shadow: 0 5px 10px #284daf33;
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="score">
        <Space vertical gap={9}>
          <div class="strip">
            <div class="actor cue1">Left</div>
            <div class="actor cue2">Main</div>
            <div class="actor cue3">Right</div>
          </div>
        </Space>
      </div>
    </section>
  )
}
