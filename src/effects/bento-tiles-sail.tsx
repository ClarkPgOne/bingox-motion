import { Icon } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .stage .surface {
    position: relative;
    width: 288px;
    padding: 15px 16px;
    background: var(--paper);
    border: 1px solid var(--border);
    border-radius: 18px;
    box-shadow: 0 13px 34px #15234324;
    display: grid;
    gap: 10px;
  }
  .surface b,
  .surface small {
    white-space: nowrap;
  }
  .stage .surface {
    height: 156px;
    grid-template-areas: 'a a b' 'a a c';
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: 1fr 1fr;
    gap: 7px;
  }
  .entry {
    display: grid;
    align-content: center;
    justify-items: center;
    gap: 3px;
    font-size: 12px;
    border-radius: 10px;
    background: var(--bx-low);
  }
  .entry:first-child {
    background: linear-gradient(140deg, var(--ink), color-mix(in srgb, var(--ink), #171a42 38%));
    color: white;
  }
  .entry:nth-child(2) {
    background: var(--soft);
  }
  .entry {
    animation: arrive var(--d) var(--ease) infinite both;
    animation-delay: calc(var(--n, 0) * var(--d) * 0.036);
  }
  @keyframes arrive {
    0%,
    100% {
      translate: 0 16px;
      opacity: 0;
      transform: rotate(4deg);
    }
    23% {
      translate: 0 -2px;
      transform: rotate(-0.4deg);
      opacity: 1;
    }
    32%,
    82% {
      opacity: 1;
      transform: none;
      translate: 0;
      scale: 1;
      filter: none;
      clip-path: none;
    }
  }
  .entry:nth-child(2) {
    animation: selectItem var(--d) var(--ease) infinite both;
  }
  @keyframes selectItem {
    0%,
    18%,
    100% {
      clip-path: inset(0 95% 0 0);
      opacity: 0.35;
    }
    40%,
    66% {
      clip-path: inset(0 -3px 0 -3px);
      opacity: 1;
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="surface">
        <div class="entry" style="grid-area:a;--n:0">
          <Icon name="check" size={17} />
          Summary
        </div>
        <div class="entry" style="grid-area:b;--n:1">
          <Icon name="bolt" size={17} />
          Info
        </div>
        <div class="entry" style="grid-area:c;--n:2">
          <Icon name="layers" size={17} />
        </div>
      </div>
    </section>
  )
}
