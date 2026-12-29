import { Icon } from '@bingox/ui'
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
    display: grid;
    gap: 10px;
  }

  .target {
    transform-origin: top;
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    9%,
    100% {
      transform: perspective(370px) rotateX(-95deg);
      opacity: 0.1;
    }
    34%,
    76% {
      transform: perspective(370px) rotateX(0);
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
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <b>Details</b>
          <Icon name="down" size={19} />
        </div>
        <div class="target">
          <div class="row" style="">
            <span class="tile">
              <Icon name="box" size={19} />
            </span>
            <small>Updated</small>
          </div>
          <div class="rail">
            <i style="width:70%" />
          </div>
        </div>
      </div>
    </section>
  )
}
