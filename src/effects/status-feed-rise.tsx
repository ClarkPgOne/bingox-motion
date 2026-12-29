import { Avatar } from '@bingox/ui'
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
    animation-delay: calc(var(--d) * 0.07) !important;
  }
  .entry:nth-child(3) {
    animation-delay: calc(var(--d) * 0.14) !important;
  }

  .entry {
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
  .entry .meta {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    18% {
      rotate: 0;
    }
    68%,
    100% {
      rotate: -5deg;
      translate: 0 -4px;
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel entries">
        <div class="entry row">
          <Avatar name="Y" tone="primary" size={28} />
          <b>Create task</b>
          <div class="meta">
            <small>2 min ago</small>
          </div>
        </div>
        <div class="entry row">
          <Avatar name="L" tone="warning" size={28} />
          <b>Add member</b>
          <div class="meta">
            <small>7 min ago</small>
          </div>
        </div>
        <div class="entry row">
          <Avatar name="H" tone="info" size={28} />
          <b>Archive draft</b>
          <div class="meta">
            <small>16 min ago</small>
          </div>
        </div>
      </div>
    </section>
  )
}
