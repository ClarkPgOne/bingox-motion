import { Icon } from '@bingox/ui'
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

  .entry:last-child {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    34%,
    73% {
      translate: 0 21px;
      opacity: 0.32;
      filter: blur(2px);
    }
  }
  .entry:last-child .meta {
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
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel entries">
        <div class="entry row">
          <Icon name="folder" size={19} />
          <b>Proposal</b>
          <div class="meta">
            <Icon name="arrow" size={19} />
          </div>
        </div>
        <div class="entry row">
          <Icon name="folder" size={19} />
          <b>Assets</b>
          <div class="meta">
            <Icon name="arrow" size={19} />
          </div>
        </div>
        <div class="entry row">
          <Icon name="folder" size={19} />
          <b>Notes</b>
          <div class="meta">
            <Icon name="arrow" size={19} />
          </div>
        </div>
      </div>
    </section>
  )
}
