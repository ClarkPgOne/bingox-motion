import { Card, Icon, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .sky {
    background: linear-gradient(169deg, #229bec, #89ddea 54%, #197491 55%, #354c9e 73%, #102d5b 74%);
    height: 88px;
    border-radius: 12px;
    padding: 14px;
    color: white;
    margin-bottom: 11px;
  }

  .sky {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    9%,
    100% {
      clip-path: polygon(0 0, -30% 0, 0 100%, 0 100%);
    }
    45%,
    78% {
      clip-path: polygon(0 0, 100% 0, 130% 100%, 0 100%);
    }
  }
  .split {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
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
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <Card>
        <div class="sky">
          <Icon name="sun" size={24} />
        </div>
        <div class="split">
          <b>Coast Road</b>
          <Tag dot tone="primary">
            2.4 km
          </Tag>
        </div>
      </Card>
    </section>
  )
}
