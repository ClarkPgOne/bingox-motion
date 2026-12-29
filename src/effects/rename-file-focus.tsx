import { Icon, Input, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .bx-tag {
    justify-self: end;
  }

  .bx-input {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    24%,
    71% {
      border-color: var(--ink);
      box-shadow:
        0 0 0 4px color-mix(in srgb, var(--ink) 19%, transparent),
        0 6px 17px color-mix(in srgb, var(--ink) 20%, transparent);
    }
  }
  .bx-tag {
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
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <div class="row" style="">
          <Icon name="edit" size={19} />
          <b>A file with this name exists</b>
        </div>
        <Input defaultValue="Plan (copy).pdf" label="New name" icon="book" />
        <Tag dot tone="primary">
          Suggestion
        </Tag>
      </div>
    </section>
  )
}
