import { Icon, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .handoff {
    width: 107px;
    background: linear-gradient(transparent 47%, var(--ink) 47% 53%, transparent 53%);
    color: var(--inktext);
  }
  .handoff svg {
    display: block;
    background: var(--paper);
    animation: go var(--d) var(--ease) infinite both;
  }
  @keyframes go {
    0% {
      translate: 0;
    }
    68%,
    88% {
      translate: 82px;
    }
  }

  .disc:last-child {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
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
  .disc:first-child {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    27%,
    70% {
      filter: drop-shadow(0 0 9px var(--ink)) brightness(1.18);
      scale: 1.07;
    }
    52% {
      filter: none;
      scale: 1;
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <div class="disc">
            <Icon name="book" size={20} />
          </div>
          <div class="handoff">
            <Icon name="arrow" size={26} />
          </div>
          <div class="disc">
            <Icon name="bolt" size={20} />
          </div>
        </div>
        <div class="split">
          <b>Plan</b>
          <Tag dot tone="primary">
            Handing off
          </Tag>
          <b>Execute</b>
        </div>
      </div>
    </section>
  )
}
