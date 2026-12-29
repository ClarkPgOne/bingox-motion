import { Tag, Icon } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .stack .row {
    height: 34px;
    border-radius: 9px;
    background: var(--bx-low);
    padding: 0 16px;
    margin-bottom: 2px;
  }
  .stack .row:first-child {
    position: relative;
    color: var(--inktext);
    background: var(--soft);
    z-index: 2;
  }

  .stack .row:first-child {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    18%,
    29% {
      translate: 0px 20.25px;
      filter: drop-shadow(0 6px 4px #24377940);
    }
    44%,
    78% {
      translate: 0px 36px;
      scale: 0.94;
    }
  }
  .stack .row:nth-child(2) {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    32%,
    69% {
      translate: 0 -36px;
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" data-scrub="y" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <b>Layers</b>
          <Tag dot tone="primary">
            3 layers
          </Tag>
        </div>
        <div class="stack">
          <div class="row" style="">
            <Icon name="layers" size={19} />
            Mask
          </div>
          <div class="row" style="">
            <Icon name="palette" size={19} />
            Gradient
          </div>
          <div class="row" style="">
            <Icon name="box" size={19} />
            Product
          </div>
        </div>
      </div>
    </section>
  )
}
