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
  .surface small,
  .cell {
    white-space: nowrap;
  }
  .cell {
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 6px 9px;
    background: var(--bx-low);
    border-radius: 9px;
  }
  .surface {
    border-left: 4px solid var(--ink);
  }
  .cell:nth-child(2) {
    background: var(--soft);
    color: var(--inktext);
  }
  .entry {
    animation: arrive var(--d) var(--ease) infinite both;
    animation-delay: calc(var(--n, 0) * var(--d) * 0.036);
  }
  @keyframes arrive {
    0%,
    100% {
      transform: perspective(600px) rotateY(84deg);
      opacity: 0;
      transform-origin: left;
    }
    23% {
      transform: perspective(600px) rotateY(-6deg);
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
        <div class="cell entry" style="--n:0">
          <Icon name="book" size={17} />
          Overview
        </div>
        <div class="cell entry" style="--n:1">
          <Icon name="download" size={17} />
          Installation
        </div>
        <div class="cell entry" style="--n:2">
          <Icon name="bolt" size={17} />
          First steps
        </div>
      </div>
    </section>
  )
}
