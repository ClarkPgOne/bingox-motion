import { Card, Icon, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .stage .bx-card {
    color: white;
    background: linear-gradient(115deg, var(--ink), #1b213f);
    overflow: hidden;
    border: 1px solid #fff5;
  }
  .bx-card h3 {
    font-size: 25px;
    margin: 18px 0;
  }
  .bx-card i {
    position: absolute;
    inset: 0;
    background: linear-gradient(120deg, transparent 18%, #fff4, transparent 70%);
    pointer-events: none;
  }

  .bx-card {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    23% {
      translate: 13px -4px;
      rotate: 3deg;
    }
    65% {
      translate: -14px 6px;
      rotate: -4deg;
    }
  }
  .bx-card i {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    100% {
      translate: -120px 0;
    }
    50% {
      translate: 120px 0;
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <Card>
        <div class="split">
          <Icon name="layers" size={24} />
          <Tag dot tone="primary">
            PRO
          </Tag>
        </div>
        <h3>Motion Club</h3>
        <div class="split">
          BINGOX<span class="mono">••• 2719</span>
        </div>
        <i />
      </Card>
    </section>
  )
}
