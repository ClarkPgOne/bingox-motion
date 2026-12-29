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
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    10%,
    100% {
      opacity: 0.27;
    }
    28%,
    47%,
    72% {
      opacity: 1;
      filter: brightness(1.22);
    }
    39%,
    58% {
      opacity: 0.45;
    }
  }
  .disc {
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
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <div class="row" style="">
          <div class="disc">
            <Icon name="bolt" size={20} />
          </div>
          <div>
            <b>Low battery</b>
            <br />
            <small>Connect a charger</small>
          </div>
        </div>
      </div>
    </section>
  )
}
