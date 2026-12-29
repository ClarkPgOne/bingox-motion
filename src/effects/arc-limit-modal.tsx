import { Icon, Tag, Button } from '@bingox/ui'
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
  .cue1 {
    animation: buzzcue10 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    color: var(--inktext);
  }
  @keyframes squashcue20 {
    0%,
    100% {
      scale: 1;
    }
    41% {
      scale: 1.03 0.25;
      filter: blur(1px);
    }
    65% {
      scale: 0.96 1.13;
    }
  }
  .cue2 {
    animation: squashcue20 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
    font-size: 25px;
    letter-spacing: -0.7px;
    font-weight: 760;
    color: var(--inktext);
  }
  @keyframes stampcue30 {
    0%,
    20%,
    100% {
      scale: 1.65;
      opacity: 0;
      rotate: -29deg;
    }
    41% {
      scale: 0.84;
      opacity: 1;
    }
    52%,
    82% {
      scale: 1;
      rotate: -7deg;
    }
  }
  .cue3 {
    animation: stampcue30 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
  @keyframes shinecue40 {
    5%,
    95% {
      filter: brightness(0.85);
    }
    48% {
      filter: brightness(1.3) saturate(1.6);
      box-shadow: 0 0 0 7px var(--soft);
      border-radius: 8px;
    }
  }
  .cue4 {
    animation: shinecue40 var(--d) var(--ease) calc(var(--d) * 0) infinite both;
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="score">
        <div class="strip">
          <div class="actor cue1">
            <Icon name="bolt" size={22} />
          </div>
          <div class="actor cue2">0</div>
        </div>
        <div class="strip">
          <div class="actor cue3">
            <Tag dot tone="primary">
              Limit
            </Tag>
          </div>
          <div class="actor cue4">
            <Button variant="primary">Boost</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
