import { Flex, Icon } from '@bingox/ui'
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
  .target {
    width: 82px;
  }
  .big {
    flex: 1;
  }

  .target {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    9%,
    100% {
      transform: scaleX(0.04);
      opacity: 0;
    }
    31% {
      transform: scaleX(1.05);
      opacity: 1;
    }
    39%,
    77% {
      transform: none;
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
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <Flex>
          <div class="target">
            <span class="tile">
              <Icon name="menu" size={19} />
            </span>
            Panel
          </div>
          <div class="big">
            <div class="disc">
              <Icon name="layers" size={20} />
            </div>
            Canvas
          </div>
        </Flex>
      </div>
    </section>
  )
}
