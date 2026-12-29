import { Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .board {
    height: 87px;
    position: relative;
  }
  .board b {
    display: block;
    position: absolute;
    top: 0;
    right: 0;
    border: 1px dashed var(--ink);
    padding: 10px 28px 42px;
    border-radius: 12px;
  }
  .board .bx-tag {
    position: absolute;
    left: 10px;
    top: 8px;
  }

  .board .bx-tag {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    31% {
      translate: 95.2px 35.84px;
      scale: 1.12;
    }
    40%,
    72% {
      translate: 85px 32px;
    }
  }
  .board b {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    29%,
    61% {
      box-shadow: 0 0 0 0 color-mix(in srgb, var(--ink) 58%, transparent);
    }
    28%,
    60%,
    91% {
      box-shadow: 0 0 0 15px transparent;
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" data-scrub="x" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <b>Organize</b>
          <Tag dot tone="primary">
            Board
          </Tag>
        </div>
        <div class="board">
          <b>UI review</b>
          <Tag dot tone="warning">
            Priority
          </Tag>
        </div>
      </div>
    </section>
  )
}
