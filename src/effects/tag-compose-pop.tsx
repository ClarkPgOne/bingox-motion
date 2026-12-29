import { Tag, Input, Button } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .row:first-child {
    gap: 4px;
  }
  .bx-tag:nth-child(2) {
    animation-delay: calc(var(--d) * 0.05) !important;
  }
  .bx-tag:nth-child(3) {
    animation-delay: calc(var(--d) * 0.1) !important;
  }

  .bx-tag {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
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
  .bx-btn {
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
  let tags = ['Design', 'Project', 'Ship']
  let text = 'Motion'
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <div class="row">
          {tags.map((word) => (
            <Tag>{word}</Tag>
          ))}
        </div>
        <div class="row" style="">
          <Input placeholder="New tag" bind:value={text} />
          <Button
            icon="plus"
            label="Add"
            onClick={() => {
              if (text.trim()) {
                tags = [...tags.slice(-2), text.slice(0, 5)]
                text = ''
              }
            }}
          />
        </div>
      </div>
    </section>
  )
}
