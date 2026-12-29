import { Tag, Icon } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .drop {
    display: grid;
    place-items: center;
    height: 46px;
    width: 48px;
    border: 2px dashed var(--ink);
    border-radius: 13px;
    color: var(--inktext);
  }
  .grab {
    position: relative;
    z-index: 1;
  }

  .grab {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    20% {
      translate: 78px -26px;
      rotate: -12deg;
    }
    43%,
    72% {
      translate: 156px 0px;
    }
  }
  .drop {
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
    <section class="stage" data-bx-theme="light" data-scrub="x" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <b>Archive</b>
          <Tag dot tone="primary">
            Library
          </Tag>
        </div>
        <div class="unit split">
          <div class="grab">
            <div class="disc">
              <Icon name="book" size={20} />
            </div>
          </div>
          <div class="drop">
            <Icon name="folder" size={19} />
          </div>
        </div>
      </div>
    </section>
  )
}
