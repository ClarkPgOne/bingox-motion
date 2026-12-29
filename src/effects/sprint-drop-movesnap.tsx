import { Tag, Avatar } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .bin {
    height: 72px;
    position: relative;
  }
  .bin:after {
    content: '';
    position: absolute;
    inset: 0 10px 0 108px;
    background: var(--soft);
    border: 2px dashed var(--ink);
    border-radius: 12px;
  }
  .bin .unit {
    width: 122px;
    z-index: 2;
    background: var(--paper);
    box-shadow: 0 4px 17px #1114;
    display: grid;
    gap: 5px;
  }

  .bin .unit {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    31% {
      translate: 120.96px 0px;
      scale: 1.12;
    }
    40%,
    72% {
      translate: 108px 0px;
    }
  }
  .bin:after {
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
          <Tag dot tone="primary">
            To do
          </Tag>
          <Tag dot tone="success">
            In dev
          </Tag>
        </div>
        <div class="bin">
          <div class="unit">
            <div class="row" style="">
              <Avatar name="Z" tone="primary" size={23} />
              Link API
            </div>
            <small>BX · 412</small>
          </div>
        </div>
      </div>
    </section>
  )
}
