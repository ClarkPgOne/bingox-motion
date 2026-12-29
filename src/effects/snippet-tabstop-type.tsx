import { Icon, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .unit b {
    background: var(--soft);
    padding: 1px 4px;
    display: inline-block;
    color: var(--inktext);
  }
  .unit .row {
    margin-top: 8px;
  }

  .unit b {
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
    20%,
    65% {
      transform: translateY(4px) scale(0.88);
    }
    31%,
    75% {
      transform: scale(1.07);
    }
    43%,
    92% {
      transform: none;
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <div class="row" style="">
            <Icon name="code" size={17} />
            <b>snippet.ts</b>
          </div>
          <small>BingoX Studio</small>
        </div>
        <div class="unit mono">
          <p>
            import <b>Scene</b> from
          </p>
          <p>
            　'./<b>Scene</b>.tsx'
          </p>
          <div class="row" style="">
            <Tag dot tone="primary">
              Tab
            </Tag>
            <small>Next field</small>
          </div>
        </div>
      </div>
    </section>
  )
}
