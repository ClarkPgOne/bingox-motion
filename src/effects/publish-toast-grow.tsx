import { Icon } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .stage .bx-msg {
    padding: 11px 17px;
    border-radius: 12px;
  }
  .stage .bx-loading {
    justify-content: center;
  }
  .bx-msg svg {
    flex: none;
  }

  .rail i {
    transform-origin: left;
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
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
  small {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    18% {
      rotate: 0;
    }
    68%,
    100% {
      rotate: 360deg;
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <div class="row" style="">
            <Icon name="folder" size={19} />
            Sync to workspace
          </div>
          <small>4s left</small>
        </div>
        <div class="rail">
          <i style="width:84%" />
        </div>
      </div>
    </section>
  )
}
