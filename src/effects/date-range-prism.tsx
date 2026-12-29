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
  .week {
    display: flex;
    text-align: center;
  }
  .week div {
    flex: 1;
    display: grid;
    gap: 7px;
  }
  .week b {
    line-height: 32px;
  }
  .week div:nth-child(n + 2):nth-child(-n + 5) b {
    background: var(--soft);
    color: var(--inktext);
  }
  .week div:is(:nth-child(2), :nth-child(5)) b {
    background: var(--ink);
    border-radius: 12px;
    color: white;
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
  .week div:nth-child(5) b {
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
        <div class="split">
          <b class="row">
            <Icon name="compass" size={17} />
            April
          </b>
          <Tag dot tone="primary">
            4 days
          </Tag>
        </div>
        <div class="week">
          <div class="entry" style="--n:0">
            <small>M</small>
            <b>8</b>
          </div>
          <div class="entry" style="--n:1">
            <small>T</small>
            <b>9</b>
          </div>
          <div class="entry" style="--n:2">
            <small>W</small>
            <b>10</b>
          </div>
          <div class="entry" style="--n:3">
            <small>T</small>
            <b>11</b>
          </div>
          <div class="entry" style="--n:4">
            <small>F</small>
            <b>12</b>
          </div>
          <div class="entry" style="--n:5">
            <small>S</small>
            <b>13</b>
          </div>
          <div class="entry" style="--n:6">
            <small>S</small>
            <b>14</b>
          </div>
        </div>
      </div>
    </section>
  )
}
