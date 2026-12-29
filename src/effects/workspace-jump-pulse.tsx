import { Avatar, Tag, Tabs } from '@bingox/ui'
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
  let team = 'Studio'
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="surface">
        <div class="split">
          <span class="row">
            <Avatar name={team} size={38} />
            <b class="focus">{team}</b>
          </span>
          <Tag dot tone="success">
            Online
          </Tag>
        </div>
        <div class="entry">
          <Tabs items={['Studio', 'Labs', 'HQ']} bind:value={team} label="Team" />
        </div>
      </div>
    </section>
  )
}
