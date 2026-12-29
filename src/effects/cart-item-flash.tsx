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
    29%,
    49% {
      background: var(--ink);
      color: white;
      box-shadow: 0 3px 18px color-mix(in srgb, var(--ink) 42%, transparent);
    }
  }
  .entry:nth-child(2) .meta {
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
          <Icon name="box" size={19} />
          <b>Linen tote</b>
          <div class="meta">
            <strong>¥ 35</strong>
          </div>
        </div>
        <div class="entry row">
          <Icon name="box" size={19} />
          <b>Peak mug</b>
          <div class="meta">
            <strong>¥ 62</strong>
          </div>
        </div>
        <div class="entry row">
          <Icon name="box" size={19} />
          <b>Daylight scent</b>
          <div class="meta">
            <strong>¥ 89</strong>
          </div>
        </div>
      </div>
    </section>
  )
}
