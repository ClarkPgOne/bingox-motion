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
    stroke-dasharray: 5 6;
    animation: stream calc(var(--d) / 2) linear infinite;
  }
  @keyframes stream {
    to {
      stroke-dashoffset: -77;
    }
  }
  .entry {
    animation: arrive var(--d) var(--ease) infinite both;
    animation-delay: calc(var(--n, 0) * var(--d) * 0.036);
  }
  @keyframes arrive {
    0%,
    100% {
      clip-path: polygon(0 0, 0 0, -20% 100%, 0 100%);
      filter: brightness(1.8);
    }
    23% {
      clip-path: polygon(0 0, 135% 0, 110% 100%, 0 100%);
      filter: brightness(1);
      opacity: 1;
    }
    32%,
    82% {
      opacity: 1;
      transform: none;
      translate: 0;
      scale: 1;
      filter: none;
      clip-path: polygon(0 0, 135% 0, 110% 100%, 0 100%);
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
            <Icon name="layers" size={17} />
            Replication
          </b>
          <span class="focus">
            <Tag dot tone="primary">
              Running
            </Tag>
          </span>
        </div>
        <div class="chart">
          <svg width="254" height="114" fill="none">
            <path stroke="var(--border)" stroke-width="4" d="M31 43 Q72 -7 127 43 T222 43" />
            <path
              class="link"
              d="M31 43 Q72 -7 127 43 T222 43"
              stroke="var(--inktext)"
              stroke-width="3"
              stroke-linecap="round"
            />
          </svg>
          <div class="node entry" style="--n:0;left:31px;top:43px">
            <span class="tile">
              <Icon name="mail" size={17} />
            </span>
            <small>Source</small>
          </div>
          <div class="node entry" style="--n:1;left:127px;top:43px">
            <span class="tile">
              <Icon name="home" size={17} />
            </span>
            <small>Sync</small>
          </div>
          <div class="node entry" style="--n:2;left:222px;top:43px">
            <span class="tile">
              <Icon name="user" size={17} />
            </span>
            <small>Mirror</small>
          </div>
        </div>
      </div>
    </section>
  )
}
