import { Icon, Tag } from '@bingox/ui'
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
  .surface .entry {
    min-height: 34px;
    padding: 0 6px;
    font-size: 13px;
  }
  .entry:nth-child(3) {
    border-radius: 8px;
    background: var(--soft);
  }
  .row i {
    display: block;
    width: 23px;
    height: 23px;
    border-radius: 50%;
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
  .entry:nth-child(3) > :last-child {
    animation: selectItem var(--d) var(--ease) infinite both;
  }
  @keyframes selectItem {
    34%,
    66% {
      box-shadow: 0 0 0 5px var(--soft);
      filter: brightness(1.18);
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="surface">
        <div class="split entry" style="--n:0">
          <span class="row">
            <Icon name="arrow" size={17} />
            Solace
          </span>
          <Tag dot tone="success">
            +5.2%
          </Tag>
        </div>
        <div class="split entry" style="--n:1">
          <span class="row">
            <Icon name="down" size={17} />
            Maple
          </span>
          <Tag dot tone="warning">
            −1.6%
          </Tag>
        </div>
        <div class="split entry" style="--n:2">
          <span class="row">
            <Icon name="arrow" size={17} />
            Cobalt
          </span>
          <Tag dot tone="success">
            +2.8%
          </Tag>
        </div>
      </div>
    </section>
  )
}
