import { Icon, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .reply {
    width: max-content;
    border-right: 2px solid var(--ink);
    padding-right: 3px;
  }
  .reply:last-child {
    animation-delay: calc(var(--d) * 0.22) !important;
  }

  .reply {
    animation-timing-function: steps(12) !important;
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    9%,
    100% {
      clip-path: inset(0 100% 0 0);
    }
    60%,
    85% {
      clip-path: inset(0);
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
        <div class="row" style="">
          <div class="disc">
            <Icon name="bolt" size={18} />
          </div>
          <b>BingoX AI</b>
          <Tag dot tone="primary">
            Writing
          </Tag>
        </div>
        <div class="reply">A breeze ripples the lake.</div>
        <div class="reply">Lights flicker on the water.</div>
      </div>
    </section>
  )
}
