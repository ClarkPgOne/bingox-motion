import { Icon, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .channel {
    width: 111px;
    border-top: 2px dashed var(--ink);
    height: 1px;
    position: relative;
  }
  .channel svg {
    position: absolute;
    top: -13px;
    left: 0;
    color: var(--ink);
    background: var(--paper);
    animation: file var(--d) var(--ease) infinite both;
  }
  @keyframes file {
    50%,
    71% {
      left: 86px;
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
    0%,
    12%,
    58%,
    100% {
      translate: 0 0;
    }
    34% {
      translate: 0 -11px;
      scale: 1.13;
      filter: brightness(1.13);
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <div class="disc">
            <Icon name="home" size={20} />
          </div>
          <div class="channel">
            <Icon name="folder" size={22} />
          </div>
          <div class="disc">
            <Icon name="grid" size={20} />
          </div>
        </div>
        <div class="split">
          Local
          <Tag dot tone="primary">
            Syncing
          </Tag>
          Mobile
        </div>
      </div>
    </section>
  )
}
