import { Input, Icon } from '@bingox/ui'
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

  .entry {
    animation: arrive var(--d) var(--ease) infinite both;
    animation-delay: calc(var(--n, 0) * var(--d) * 0.036);
  }
  @keyframes arrive {
    0%,
    100% {
      clip-path: circle(0% at 8% 60%);
    }
    23% {
      clip-path: circle(125% at 8% 60%);
      opacity: 1;
    }
    32%,
    82% {
      opacity: 1;
      transform: none;
      translate: 0;
      scale: 1;
      filter: none;
      clip-path: circle(125% at 8% 60%);
    }
  }
  .surface .bx-input {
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
        <Input label="Find a page" defaultValue="Projects" icon="search" />
        <div class="row entry" style="--n:0">
          <Icon name="box" size={17} />
          My projects<small style="margin-left:auto">↵</small>
        </div>
        <div class="row entry" style="--n:1">
          <Icon name="plus" size={17} />
          New project<small style="margin-left:auto">↵</small>
        </div>
      </div>
    </section>
  )
}
