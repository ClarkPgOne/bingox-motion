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
  .chart {
    height: 118px;
    position: relative;
  }
  .node {
    position: absolute;
    width: 58px;
    margin: -15px 0 0 -29px;
    display: grid;
    justify-items: center;
    gap: 1px;
  }
  .node .tile {
    border-radius: 9px;
    width: 30px;
    height: 30px;
    box-shadow: 0 0 0 3px var(--paper);
  }
  .node small {
    padding: 1px 3px;
    background: var(--paper);
    font-size: 11px;
  }
  .node:last-child .tile {
    color: white;
    background: var(--ink);
  }
  .link {
    stroke-dasharray: 8 10;
    animation: stream calc(var(--d) / 2) linear infinite;
  }
  @keyframes stream {
    to {
      stroke-dashoffset: -126;
    }
  }
  .entry {
    animation: arrive var(--d) var(--ease) infinite both;
    animation-delay: calc(var(--n, 0) * var(--d) * 0.036);
  }
  @keyframes arrive {
    0%,
    100% {
      transform: translateX(-20px) skewX(-12deg);
      opacity: 0;
    }
    23% {
      transform: translateX(3px) skewX(1deg);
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
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="surface">
        <div class="split">
          <b class="row">
            <Icon name="layers" size={17} />
            Event
          </b>
          <span class="focus">
            <Tag dot tone="primary">
              Running
            </Tag>
          </span>
        </div>
        <div class="chart">
          <svg width="254" height="114" fill="none">
            <path stroke="var(--border)" stroke-width="4" d="M31 20 H74 V60 H176 V20 H222" />
            <path
              class="link"
              d="M31 20 H74 V60 H176 V20 H222"
              stroke="var(--inktext)"
              stroke-width="3"
              stroke-linecap="round"
            />
          </svg>
          <div class="node entry" style="--n:0;left:31px;top:20px">
            <span class="tile">
              <Icon name="folder" size={17} />
            </span>
            <small>Click</small>
          </div>
          <div class="node entry" style="--n:1;left:127px;top:60px">
            <span class="tile">
              <Icon name="book" size={17} />
            </span>
            <small>Send</small>
          </div>
          <div class="node entry" style="--n:2;left:222px;top:20px">
            <span class="tile">
              <Icon name="mail" size={17} />
            </span>
            <small>Store</small>
          </div>
        </div>
      </div>
    </section>
  )
}
