import { Notification } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .back {
    position: absolute;
    width: 230px;
    height: 70px;
    border-radius: 14px;
    top: 87px;
    background: var(--paper);
    opacity: 0.76;
    box-shadow: 0 10px 20px #1c244c25;
  }
  .note {
    z-index: 1;
  }

  .note {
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
  .back {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    30%,
    70% {
      scale: 0.68;
      opacity: 0.45;
      filter: grayscale(1);
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="back" />
      <div class="note">
        <Notification title="New comment">Sam replied to your design.</Notification>
      </div>
    </section>
  )
}
