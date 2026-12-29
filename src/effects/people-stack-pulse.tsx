import { Avatar } from '@bingox/ui'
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
  .entry:nth-child(2) {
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
      filter: blur(5px);
      opacity: 0;
      scale: 1.05;
    }
    23% {
      filter: blur(0) brightness(1.16);
      scale: 0.99;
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
  .entry:nth-child(2) > :last-child {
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
        <div class="split entry" style="--n:0">
          <span class="row">
            <Avatar name="Ari Chen" size={31} />
            Ari Chen
          </span>
          <small>Design</small>
        </div>
        <div class="split entry" style="--n:1">
          <span class="row">
            <Avatar name="Mia Bell" size={31} />
            Mia Bell
          </span>
          <small>Dev</small>
        </div>
        <div class="split entry" style="--n:2">
          <span class="row">
            <Avatar name="Leo Park" size={31} />
            Leo Park
          </span>
          <small>QA</small>
        </div>
      </div>
    </section>
  )
}
