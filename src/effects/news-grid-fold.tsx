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
    grid-template-areas: 'a a a' 'b c d';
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
      transform: perspective(450px) rotateX(-76deg);
      opacity: 0;
      transform-origin: top;
    }
    23% {
      transform: perspective(450px) rotateX(5deg);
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
    40%,
    66% {
      scale: 1.035;
      filter: brightness(1.1) saturate(1.6);
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="surface">
        <div class="entry" style="grid-area:a;--n:0">
          <Icon name="layers" size={17} />
          Today
        </div>
        <div class="entry" style="grid-area:b;--n:1">
          <Icon name="box" size={17} />
          Latest
        </div>
        <div class="entry" style="grid-area:c;--n:2">
          <Icon name="folder" size={17} />
        </div>
        <div class="entry" style="grid-area:d;--n:3">
          <Icon name="book" size={17} />
        </div>
      </div>
    </section>
  )
}
