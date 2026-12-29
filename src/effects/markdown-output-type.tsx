import { Icon, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .panel h3 {
    padding-left: 10px;
    border-left: 4px solid var(--ink);
    font-size: 21px;
  }

  h3 {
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
  .unit {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    10%,
    100% {
      opacity: 0.27;
    }
    28%,
    47%,
    72% {
      opacity: 1;
      filter: brightness(1.22);
    }
    39%,
    58% {
      opacity: 0.45;
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <div class="row" style="">
            <Icon name="book" size={19} />
            <b>README.md</b>
          </div>
          <Tag dot tone="primary">
            Preview
          </Tag>
        </div>
        <div class="mono unit"># Build in motion</div>
        <h3>Build in motion</h3>
      </div>
    </section>
  )
}
