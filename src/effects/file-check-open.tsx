import { Icon, Message } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .result .bx-msg {
    width: 100%;
  }

  .result {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    12%,
    100% {
      clip-path: inset(0 -5px 100% -5px round 7px);
    }
    44%,
    76% {
      clip-path: inset(-5px round 7px);
    }
  }
  .disc {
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
        <div class="row" style="">
          <div class="disc">
            <Icon name="book" size={20} />
          </div>
          <strong>Guide.pdf</strong>
          <small>3.5 MB</small>
        </div>
        <div class="result">
          <Message>File type verified</Message>
        </div>
      </div>
    </section>
  )
}
