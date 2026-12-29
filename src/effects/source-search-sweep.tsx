import { Icon, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  mark {
    display: inline-block;
    color: var(--fg);
    background: var(--soft);
    border-radius: 4px;
    padding: 1px 4px;
  }
  mark + br + mark,
  mark:last-child {
    animation-delay: calc(var(--d) * 0.09) !important;
  }

  mark {
    background: linear-gradient(120deg, var(--soft), var(--ink), var(--soft));
    background-size: 320% 100%;
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    100% {
      background-position: 0 0;
    }
    62%,
    77% {
      background-position: 95% 0;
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
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <div class="row" style="">
            <Icon name="search" size={19} />
            <b>duration</b>
          </div>
          <Tag dot tone="primary">
            2 / 2
          </Tag>
        </div>
        <div class="mono unit">
          const <mark>duration</mark> = 320
          <br />
          run(el, <mark>duration</mark>)
        </div>
      </div>
    </section>
  )
}
