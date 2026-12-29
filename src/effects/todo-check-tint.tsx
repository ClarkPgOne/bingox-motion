import { Checkbox } from '@bingox/ui'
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
    25%,
    72% {
      background: var(--soft);
      color: var(--inktext);
      box-shadow: inset 4px 0 0 var(--ink);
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
      rotate: 360deg;
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel entries">
        <div class="entry row">
          <Checkbox label="Set agenda" defaultValue={true} />
          <b>Set agenda</b>
          <div class="meta">
            <small>Today</small>
          </div>
        </div>
        <div class="entry row">
          <Checkbox label="Invite speakers" defaultValue={false} />
          <b>Invite speakers</b>
          <div class="meta">
            <small>Wed</small>
          </div>
        </div>
        <div class="entry row">
          <Checkbox label="Book venue" defaultValue={true} />
          <b>Book venue</b>
          <div class="meta">
            <small>Tomorrow</small>
          </div>
        </div>
      </div>
    </section>
  )
}
