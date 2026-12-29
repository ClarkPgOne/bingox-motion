import { Input, Message } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .reply .bx-msg {
    width: 100%;
  }

  .reply {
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
  .bx-input {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    24%,
    71% {
      border-color: var(--ink);
      box-shadow:
        0 0 0 4px color-mix(in srgb, var(--ink) 19%, transparent),
        0 6px 17px color-mix(in srgb, var(--ink) 20%, transparent);
    }
  }
`
export function Scene() {
  let address = 'hi@example.com'
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <Input icon="mail" label="Email" bind:value={address} />
        <div class="reply">
          {address.includes('@') ? (
            <Message>Email looks good</Message>
          ) : (
            <Message tone="danger">Enter a full email address</Message>
          )}
        </div>
      </div>
    </section>
  )
}
