import { Tag, Icon, Badge } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .dock {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 6px;
  }
  .dock .tile {
    border-radius: 50%;
  }
  .dock > .tile:nth-child(3) {
    background: var(--ink);
    color: white;
    scale: 1.25;
  }

  .dock {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    9%,
    100% {
      transform: translateY(26px);
      opacity: 0;
    }
    29% {
      transform: translateY(-4px);
    }
    37%,
    79% {
      transform: none;
      opacity: 1;
    }
  }
  .bx-badge sup {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    10%,
    97%,
    100% {
      transform: scale(0.15);
      opacity: 0;
    }
    31% {
      transform: scale(1.16);
      opacity: 1;
    }
    40%,
    76% {
      transform: scale(1);
      opacity: 1;
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <strong>Studio</strong>
          <Tag dot tone="primary">
            Online
          </Tag>
        </div>
        <div class="dock">
          <span class="tile">
            <Icon name="home" size={19} />
          </span>
          <span class="tile">
            <Icon name="folder" size={19} />
          </span>
          <span class="tile">
            <Icon name="plus" size={19} />
          </span>
          <Badge count={3}>
            <span class="tile">
              <Icon name="message" size={19} />
            </span>
          </Badge>
          <span class="tile">
            <Icon name="user" size={19} />
          </span>
        </div>
      </div>
    </section>
  )
}
