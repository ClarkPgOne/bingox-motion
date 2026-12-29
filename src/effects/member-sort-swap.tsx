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

  .entry:first-child {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    32%,
    69% {
      translate: 0 36px;
      z-index: 3;
      background: var(--soft);
    }
  }
  .entry:first-child .meta {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    20%,
    65% {
      transform: translateY(4px) scale(0.88);
    }
    31%,
    75% {
      transform: scale(1.07);
    }
    43%,
    92% {
      transform: none;
    }
  }
  .entry:nth-child(2) {
    animation: track3 var(--d) var(--ease) infinite both;
  }
  @keyframes track3 {
    32%,
    69% {
      translate: 0 -36px;
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel entries">
        <div class="entry row">
          <Avatar name="Y" tone="primary" size={28} />
          <b>Yi Yang</b>
          <div class="meta">
            <small>Design</small>
          </div>
        </div>
        <div class="entry row">
          <Avatar name="L" tone="warning" size={28} />
          <b>May Lin</b>
          <div class="meta">
            <small>Dev</small>
          </div>
        </div>
        <div class="entry row">
          <Avatar name="H" tone="info" size={28} />
          <b>Zhou Hu</b>
          <div class="meta">
            <small>Product</small>
          </div>
        </div>
      </div>
    </section>
  )
}
