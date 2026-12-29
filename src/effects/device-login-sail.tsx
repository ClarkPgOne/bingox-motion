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
  .relay {
    width: 144px;
    color: var(--ink);
    border-top: 2px dashed var(--ink);
    height: 2px;
  }
  .relay svg {
    translate: 0 -10px;
    animation: cross var(--d) infinite;
  }
  @keyframes cross {
    0%,
    100% {
      translate: 0 -10px;
    }
    68%,
    82% {
      translate: 130px -10px;
    }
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
  .focus {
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
        <div class="split">
          <b class="row">
            <Icon name="user" size={17} />
            Device login
          </b>
          <Tag dot tone="success">
            Secure
          </Tag>
        </div>
        <div class="split entry">
          <span class="tile">
            <Icon name="box" size={17} />
          </span>
          <div class="relay">
            <Icon name="arrow" size={17} />
          </div>
          <span class="tile focus">
            <Icon name="check" size={17} />
          </span>
        </div>
        <div class="split">
          <small>MacBook</small>
          <small>Phone</small>
        </div>
      </div>
    </section>
  )
}
