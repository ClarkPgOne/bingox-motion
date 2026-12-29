import { Layout, Button } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .target,
  .big {
    background: var(--bx-low);
    border-radius: 10px;
    display: grid;
    place-items: center;
    padding: 9px;
    gap: 6px;
    color: var(--fg);
  }
  .big {
    height: 106px;
    position: relative;
    background: linear-gradient(135deg, var(--soft), color-mix(in srgb, var(--ink) 47%, white));
    color: #142041;
    font-weight: bold;
  }
  .bx-layout {
    gap: 18px;
  }
  .target {
    padding-top: 9px;
    border-top: 1px solid var(--border);
  }

  .target {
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
  svg {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    29%,
    61% {
      box-shadow: 0 0 0 0 color-mix(in srgb, var(--ink) 58%, transparent);
    }
    28%,
    60%,
    91% {
      box-shadow: 0 0 0 15px transparent;
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="panel column">
        <Layout
          header={<b>Portfolio</b>}
          footer={
            <div class="target split">
              <Button size="sm" variant="primary" icon="check">
                Save
              </Button>
              <Button size="sm" variant="primary" icon="arrow">
                Share
              </Button>
            </div>
          }
        >
          <div class="rail">
            <i style="width:64%" />
          </div>
        </Layout>
      </div>
    </section>
  )
}
