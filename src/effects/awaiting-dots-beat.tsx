import { Avatar } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  i {
    background: var(--ink);
    border-radius: 50%;
    width: 10px;
    height: 10px;
  }
  i:nth-child(2) {
    animation-delay: calc(var(--d) * 0.09) !important;
  }
  i:nth-child(3) {
    animation-delay: calc(var(--d) * 0.18) !important;
  }

  i {
    transform-origin: bottom;
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    16%,
    61% {
      scale: 1 0.34;
    }
    39%,
    83% {
      scale: 1 1.12;
    }
  }
  .panel {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    22%,
    72% {
      transform: translateY(-5px) scale(1.055);
      box-shadow: 0 10px 19px #18154328;
      z-index: 3;
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <div class="row" style="">
            <Avatar name="L" tone="warning" size={42} />
            Calling…
          </div>
          <div class="row" style="">
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
    </section>
  )
}
