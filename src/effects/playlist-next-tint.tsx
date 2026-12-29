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

  .entry:nth-child(2) {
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
  .entry:nth-child(2) .meta {
    transform-origin: left;
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    10%,
    100% {
      scale: 0.03 1;
    }
    61%,
    81% {
      scale: 1 1;
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="panel entries">
        <div class="entry row">
          <Icon name="bolt" size={19} />
          <b>Moon Tide</b>
          <div class="meta">
            <small>02:16</small>
          </div>
        </div>
        <div class="entry row">
          <Icon name="bolt" size={19} />
          <b>Flare</b>
          <div class="meta">
            <div class="rail">
              <i style="width:72%" />
            </div>
          </div>
        </div>
        <div class="entry row">
          <Icon name="bolt" size={19} />
          <b>The Lake</b>
          <div class="meta">
            <small>04:16</small>
          </div>
        </div>
      </div>
    </section>
  )
}
