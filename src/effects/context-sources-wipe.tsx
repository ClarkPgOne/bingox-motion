import { Icon, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .panel {
    gap: 7px;
  }
  .row:nth-child(3) {
    animation-delay: calc(var(--d) * 0.1) !important;
  }
  .row:nth-child(4) {
    animation-delay: calc(var(--d) * 0.2) !important;
  }
  .row .bx-tag {
    margin-left: auto;
  }

  .row {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    12%,
    100% {
      clip-path: inset(-4px 100% -4px 0 round 8px);
    }
    48%,
    78% {
      clip-path: inset(-4px round 8px);
    }
  }
  .bx-tag {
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
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <b>3 sources</b>
        <div class="row" style="">
          <Icon name="book" size={19} />
          Design principles
          <Tag dot tone="primary">
            1
          </Tag>
        </div>
        <div class="row" style="">
          <Icon name="book" size={19} />
          UI guidelines
          <Tag dot tone="primary">
            2
          </Tag>
        </div>
        <div class="row" style="">
          <Icon name="book" size={19} />
          Changelog
          <Tag dot tone="primary">
            3
          </Tag>
        </div>
      </div>
    </section>
  )
}
