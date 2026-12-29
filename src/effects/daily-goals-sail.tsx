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
  .surface .entry {
    min-height: 34px;
    padding: 0 6px;
    font-size: 13px;
  }
  .entry:nth-child(1) {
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
  .entry:nth-child(1) > :last-child {
    animation: selectItem var(--d) var(--ease) infinite both;
  }
  @keyframes selectItem {
    42%,
    66% {
      transform: translateY(-3px);
      filter: drop-shadow(0 3px 6px var(--soft));
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="surface">
        <div class="split entry" style="--n:0">
          <span class="row">
            <i style="background:conic-gradient(#238eee 80%,var(--border) 0);mask:radial-gradient(circle,transparent 44%,black 46%)" />
            Sketch
          </span>
          <span class="row">
            <small>80%</small>
            <Icon name="check" size={14} />
          </span>
        </div>
        <div class="split entry" style="--n:1">
          <span class="row">
            <i style="background:conic-gradient(#10b99d 60%,var(--border) 0);mask:radial-gradient(circle,transparent 44%,black 46%)" />
            Prototype
          </span>
          <span class="row">
            <small>60%</small>
            <Icon name="check" size={14} />
          </span>
        </div>
        <div class="split entry" style="--n:2">
          <span class="row">
            <i style="background:conic-gradient(#fc8b3e 25%,var(--border) 0);mask:radial-gradient(circle,transparent 44%,black 46%)" />
            Ship
          </span>
          <span class="row">
            <small>25%</small>
            <Icon name="check" size={14} />
          </span>
        </div>
      </div>
    </section>
  )
}
