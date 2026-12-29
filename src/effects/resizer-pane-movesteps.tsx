import { Tag, Icon } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .panes {
    background: var(--bx-low);
    height: 75px;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 12px;
    border-radius: 12px;
    overflow: hidden;
  }
  .handle {
    position: absolute;
    display: grid;
    place-items: center;
    color: #fff;
    background: var(--ink);
    inset: 0 auto 0 72px;
    width: 12px;
    box-shadow: -128px 0 0 128px color-mix(in srgb, var(--ink) 19%, transparent);
  }

  .handle {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    18%,
    29% {
      translate: 48.6px 0px;
      filter: drop-shadow(0 6px 4px #24377940);
    }
    44%,
    78% {
      translate: 108px 0px;
      scale: 0.94;
    }
  }
  .panes .row {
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
    <section class="stage" data-bx-theme="light" data-scrub="x" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <b>Split view</b>
          <Tag dot tone="primary">
            Ratio
          </Tag>
        </div>
        <div class="panes">
          <div class="row" style="">
            <Icon name="code" size={19} />
            Code
          </div>
          <span class="handle">⋮</span>
          <Icon name="eye" size={19} />
        </div>
      </div>
    </section>
  )
}
