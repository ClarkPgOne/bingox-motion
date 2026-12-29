import { Icon } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .split i {
    height: 3px;
    flex: 1;
    background: var(--ink);
    animation: link var(--d) var(--ease) infinite both;
    transform-origin: left;
  }
  .split i:nth-child(4) {
    animation-delay: calc(var(--d) * 0.16);
  }
  @keyframes link {
    0%,
    9%,
    100% {
      scale: 0 1;
    }
    47%,
    78% {
      scale: 1;
    }
  }

  .disc:last-child {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    9%,
    100% {
      transform: scale(1.85) rotate(-19deg);
      opacity: 0;
    }
    25% {
      transform: scale(0.9);
    }
    31%,
    78% {
      transform: scale(1) rotate(-4deg);
      opacity: 1;
    }
  }
  .disc:nth-child(3) {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    12%,
    58%,
    100% {
      translate: 0 0;
    }
    34% {
      translate: 0 -11px;
      scale: 1.13;
      filter: brightness(1.13);
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <div class="disc">
            <Icon name="user" size={20} />
          </div>
          <i />
          <div class="disc">
            <Icon name="edit" size={20} />
          </div>
          <i />
          <div class="disc">
            <Icon name="check" size={20} />
          </div>
        </div>
        <div class="split">
          <b>Account</b>
          <b>Profile</b>
          <b>Confirm</b>
        </div>
      </div>
    </section>
  )
}
