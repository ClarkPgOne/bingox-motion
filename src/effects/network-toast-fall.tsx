import { Message, Loading } from '@bingox/ui'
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

  .bx-msg {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    8%,
    100% {
      transform: translateY(-40px) scale(0.94);
      opacity: 0;
    }
    29% {
      transform: translateY(5px);
    }
    36%,
    77% {
      transform: none;
      opacity: 1;
    }
  }
  .bx-loading {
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
      <div class="column">
        <Message tone="danger">Disconnected</Message>
        <Loading size={14} label="Retrying" />
      </div>
    </section>
  )
}
