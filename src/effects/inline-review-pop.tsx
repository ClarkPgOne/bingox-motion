import { Icon, Avatar } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .panel p span {
    background: #ffedbe;
    border-bottom: 2px solid var(--ink);
  }
  .bubble {
    background: var(--soft);
    padding: 7px;
    border-radius: 11px;
  }

  .bubble {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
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
  .panel p span {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    29%,
    49% {
      background: var(--ink);
      color: white;
      box-shadow: 0 3px 18px color-mix(in srgb, var(--ink) 42%, transparent);
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <div class="row" style="">
          <Icon name="edit" size={19} />
          <b>UI guidelines</b>
        </div>
        <p>
          On hover, <span>show actions.</span>
        </p>
        <div class="bubble">
          <div class="row" style="">
            <Avatar name="F" tone="warning" size={28} />
            <b>Add touch controls</b>
            <Icon name="message" size={15} />
          </div>
        </div>
      </div>
    </section>
  )
}
