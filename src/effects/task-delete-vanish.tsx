import { Icon, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .entries .entry {
    position: relative;
    height: 36px;
    padding: 0 7px;
    border-radius: 6px;
  }
  .entry + .entry {
    border-top: 1px solid var(--border);
  }
  .entry svg,
  .rank {
    color: var(--inktext);
  }
  .rank {
    font: 800 20px Georgia;
  }
  .meta {
    margin-left: auto;
  }
  .meta .rail {
    width: 67px;
  }
  .entry b {
    font-weight: 580;
  }

  .entry:nth-child(2) {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    48%,
    72% {
      clip-path: inset(0 0 0 100% round 4px);
      opacity: 0;
    }
    0%,
    100% {
      clip-path: inset(0 0 0 0 round 4px);
      opacity: 1;
    }
  }
  .entry:nth-child(2) .meta {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    18% {
      rotate: 0;
    }
    68%,
    100% {
      rotate: 360deg;
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel entries">
        <div class="entry row">
          <Icon name="check" size={19} />
          <b>Edit guide</b>
          <div class="meta">
            <Tag dot tone="neutral">
              To do
            </Tag>
          </div>
        </div>
        <div class="entry row">
          <Icon name="check" size={19} />
          <b>Check prototype</b>
          <div class="meta">
            <Tag dot tone="success">
              Done
            </Tag>
          </div>
        </div>
        <div class="entry row">
          <Icon name="check" size={19} />
          <b>Edit heading</b>
          <div class="meta">
            <Tag dot tone="neutral">
              To do
            </Tag>
          </div>
        </div>
      </div>
    </section>
  )
}
