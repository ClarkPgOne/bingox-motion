import { Icon, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .tile:nth-child(2) {
    animation-delay: calc(var(--d) * 0.08) !important;
  }
  .tile:nth-child(3) {
    animation-delay: calc(var(--d) * 0.16) !important;
  }

  .tile {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    30%,
    75% {
      translate: 14px -10px;
      rotate: 6deg;
      box-shadow:
        -5px 5px var(--soft),
        -10px 10px var(--ink);
      z-index: 2;
    }
  }
  .disc {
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
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <span class="tile">
            <Icon name="folder" size={19} />
          </span>
          <span class="tile">
            <Icon name="palette" size={19} />
          </span>
          <span class="tile">
            <Icon name="book" size={19} />
          </span>
          <Icon name="arrow" size={19} />
          <div class="disc">
            <Icon name="box" size={20} />
          </div>
        </div>
        <div class="split">
          <b>3 items</b>
          <Tag dot tone="primary">
            ZIP
          </Tag>
        </div>
      </div>
    </section>
  )
}
