import { Avatar, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .anchor {
    position: absolute;
    bottom: 17px;
  }
  .panel {
    width: 220px;
    top: -29px;
  }
  .panel:after {
    content: '';
    position: absolute;
    left: 100px;
    bottom: -6px;
    width: 12px;
    height: 12px;
    rotate: 45deg;
    background: var(--paper);
  }

  .panel {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    100% {
      translate: 0 -16px;
      opacity: 0;
    }
    30% {
      translate: 0 4px;
      opacity: 1;
    }
    45%,
    80% {
      translate: 0 0;
      opacity: 1;
    }
  }
  .anchor {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    29%,
    69% {
      scale: 1.21;
      filter: contrast(1.22);
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="anchor">
        <Avatar name="X" tone="primary" size={44} />
      </div>
      <div class="panel column">
        <div class="row" style="">
          <Avatar name="X" tone="primary" size={28} />
          <b>Luna Xu</b>
          <Tag dot tone="success">
            Online
          </Tag>
        </div>
        <small>Designer · Shanghai</small>
      </div>
    </section>
  )
}
