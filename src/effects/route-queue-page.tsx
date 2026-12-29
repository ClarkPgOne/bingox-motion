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
  .surface:before {
    content: '';
    width: 2px;
    height: 88px;
    position: absolute;
    top: 32px;
    left: 27px;
    background: var(--border);
  }
  .row i {
    position: relative;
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
  .entry:nth-child(1) > :last-child {
    animation: selectItem var(--d) var(--ease) infinite both;
  }
  @keyframes selectItem {
    46%,
    66% {
      filter: brightness(1.18);
      outline: 2px solid var(--inktext);
      outline-offset: 2px;
      border-radius: 7px;
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="surface">
        <div class="split entry" style="--n:0">
          <span class="row">
            <i style="background:#238eee;width:11px;height:11px" />
            Museum
          </span>
          <span class="row">
            <Icon name="compass" size={15} />
            <b>09:00</b>
          </span>
        </div>
        <div class="split entry" style="--n:1">
          <span class="row">
            <i style="background:#10b99d;width:11px;height:11px" />
            Gallery
          </span>
          <span class="row">
            <Icon name="compass" size={15} />
            <b>10:30</b>
          </span>
        </div>
        <div class="split entry" style="--n:2">
          <span class="row">
            <i style="background:#fc8b3e;width:11px;height:11px" />
            Café
          </span>
          <span class="row">
            <Icon name="compass" size={15} />
            <b>12:00</b>
          </span>
        </div>
      </div>
    </section>
  )
}
