import { Card, Icon, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .stage .impact {
    font-size: 34px;
    margin: 13px 0;
    height: 44px;
    line-height: 44px;
    overflow: hidden;
  }
  .impact span {
    display: block;
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    15%,
    100% {
      translate: 0 0;
    }
    35%,
    50% {
      translate: 0 -44px;
    }
    68%,
    82% {
      translate: 0 -88px;
    }
  }
  .rail i {
    transform-origin: left;
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    10%,
    100% {
      scale: 0.03 1;
    }
    61%,
    81% {
      scale: 1 1;
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <Card>
        <div class="split">
          <div class="row" style="">
            <Icon name="bolt" size={19} />
            Steps today
          </div>
          <Tag dot tone="success">
            84%
          </Tag>
        </div>
        <h3 class="impact">
          <span>
            8,124
            <br />
            8,350
            <br />
            8,462
          </span>
        </h3>
        <div class="rail">
          <i style="width:84%" />
        </div>
      </Card>
    </section>
  )
}
