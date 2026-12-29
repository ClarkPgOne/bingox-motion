import { Icon, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .artwork {
    display: flex;
    gap: 6px;
  }
  .artwork i {
    display: block;
    flex: 1;
    height: 83px;
    border-radius: 7px;
    background:
      radial-gradient(circle at 60% 32%, #ffefd2 0 14%, transparent 15%),
      linear-gradient(143deg, transparent 56%, #312876 57% 67%, #1c1548 68%),
      linear-gradient(32deg, #241c67 40%, #ea688e 41%, var(--ink));
    filter: hue-rotate(calc(var(--i) * 37deg));
    animation-delay: calc(var(--i) * 0.068 * var(--d)) !important;
  }

  .artwork i {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    12%,
    94%,
    100% {
      filter: blur(9px);
      opacity: 0.1;
    }
    34%,
    70% {
      filter: blur(0px);
      opacity: 1;
    }
  }
  .bx-tag {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    10%,
    97%,
    100% {
      transform: scale(0.15);
      opacity: 0;
    }
    31% {
      transform: scale(1.16);
      opacity: 1;
    }
    40%,
    76% {
      transform: scale(1);
      opacity: 1;
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="panel column">
        <div class="artwork">
          <i style="--i:0" />
          <i style="--i:1" />
          <i style="--i:2" />
          <i style="--i:3" />
        </div>
        <div class="split">
          <div class="row" style="">
            <Icon name="palette" size={19} />
            Preview
          </div>
          <Tag dot tone="primary">
            HD
          </Tag>
        </div>
      </div>
    </section>
  )
}
