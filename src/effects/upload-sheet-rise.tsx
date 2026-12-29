import { Icon, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .shade {
    position: absolute;
    inset: 8px 17px;
    border-radius: 16px;
    background: linear-gradient(130deg, #14295738, #13173570);
    pointer-events: none;
    animation: shade var(--d) var(--ease) infinite both;
  }
  @keyframes shade {
    0%,
    100% {
      opacity: 0.15;
    }
    33%,
    79% {
      opacity: 1;
    }
  }
  .panel {
    margin-top: 82px;
    border-radius: 20px 20px 0 0;
    width: 320px;
  }
  .handle {
    width: 40px;
    height: 4px;
    background: var(--border);
    border-radius: 10px;
    justify-self: center;
  }

  .panel {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    9%,
    100% {
      transform: translateY(26px);
      opacity: 0;
    }
    29% {
      transform: translateY(-4px);
    }
    37%,
    79% {
      transform: none;
      opacity: 1;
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
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="shade" />
      <div class="panel column">
        <i class="handle" />
        <div class="row" style="">
          <span class="tile">
            <Icon name="folder" size={19} />
          </span>
          <strong>Assets.zip</strong>
          <Tag dot tone="primary">
            82%
          </Tag>
        </div>
        <div class="rail">
          <i style="width:82%" />
        </div>
      </div>
    </section>
  )
}
