import { Tag } from '@bingox/ui'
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
  .entry .meta {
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
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="panel entries">
        <div class="entry row">
          <b class="rank">1</b>
          <b>Simple UI</b>
          <div class="meta">
            <Tag dot tone="primary">
              +812
            </Tag>
          </div>
        </div>
        <div class="entry row">
          <b class="rank">2</b>
          <b>Color guide</b>
          <div class="meta">
            <Tag dot tone="primary">
              +593
            </Tag>
          </div>
        </div>
        <div class="entry row">
          <b class="rank">3</b>
          <b>Light study</b>
          <div class="meta">
            <Tag dot tone="primary">
              +162
            </Tag>
          </div>
        </div>
      </div>
    </section>
  )
}
