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

  .panel {
    background-image: linear-gradient(
      105deg,
      transparent 36%,
      #ffffff78 45%,
      var(--soft) 50%,
      transparent 60%
    );
    background-size: 320% 100%;
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    9%,
    100% {
      background-position: 115% 0;
    }
    77% {
      background-position: -15% 0;
    }
  }
  .rail i {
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
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <b>85% of quota used</b>
          <Icon name="bell" size={19} />
        </div>
        <div class="rail">
          <i style="width:85%" />
        </div>
        <small>Details</small>
      </div>
    </section>
  )
}
