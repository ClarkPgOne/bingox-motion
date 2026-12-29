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
  .stage .mono {
    display: grid;
    background: var(--bx-low);
    padding: 8px 10px;
    border-radius: 11px;
    gap: 3px;
    font-size: 13px;
  }
  .entry {
    height: 28px;
  }
  .mono b {
    padding: 2px 6px;
    color: var(--inktext);
    background: var(--soft);
    border-left: 2px solid var(--ink);
    text-decoration: underline;
  }
  .mono i {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #3388ee;
  }
  .entry {
    animation: arrive var(--d) var(--ease) infinite both;
    animation-delay: calc(var(--n, 0) * var(--d) * 0.036);
  }
  @keyframes arrive {
    0%,
    100% {
      transform: translate(25px, -9px) rotate(8deg) scale(0.84);
      opacity: 0;
    }
    23% {
      transform: translate(-2px, 1px) rotate(-1deg) scale(1.01);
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
        <div class="split">
          <b class="row">
            <Icon name="code" size={17} />
            utils.ts
          </b>
          <Tag dot tone="primary">
            3 uses
          </Tag>
        </div>
        <div class="mono">
          <div class="row entry">
            <small>01</small>fn
          </div>
          <div class="row entry" style="--n:2">
            <small>02</small>
            <b class="focus">format(value)</b>
          </div>
        </div>
      </div>
    </section>
  )
}
