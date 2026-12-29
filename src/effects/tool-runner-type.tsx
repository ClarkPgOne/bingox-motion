import { Icon, Loading, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .unit {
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
  .bx-tag {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    9%,
    100% {
      transform: scale(1.85) rotate(-19deg);
      opacity: 0;
    }
    25% {
      transform: scale(0.9);
    }
    31%,
    78% {
      transform: scale(1) rotate(-4deg);
      opacity: 1;
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <div class="row" style="">
          <span class="tile">
            <Icon name="code" size={19} />
          </span>
          <strong>Search tool</strong>
        </div>
        <div class="mono unit">findDocs ( “Motion” )</div>
        <div class="split">
          <Loading label="Searching" size={14} />
          <Tag dot tone="primary">
            12 results
          </Tag>
        </div>
      </div>
    </section>
  )
}
