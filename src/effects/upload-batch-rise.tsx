import { Icon, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .split:nth-child(2) {
    animation-delay: calc(0.09 * var(--d)) !important;
  }
  .split:nth-child(3) {
    animation-delay: calc(0.18 * var(--d)) !important;
  }

  .split {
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
  .bx-tag {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    25%,
    72% {
      background: var(--soft);
      color: var(--inktext);
      box-shadow: inset 4px 0 0 var(--ink);
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <div class="row" style="">
            <Icon name="layers" size={19} />
            UI.fig
          </div>
          <Tag dot tone="success">
            Done
          </Tag>
        </div>
        <div class="split">
          <div class="row" style="">
            <Icon name="book" size={19} />
            Text.pdf
          </div>
          <Tag dot tone="primary">
            Busy
          </Tag>
        </div>
        <div class="split">
          <div class="row" style="">
            <Icon name="book" size={19} />
            Icon.svg
          </div>
          <Tag dot tone="neutral">
            Queued
          </Tag>
        </div>
      </div>
    </section>
  )
}
