import { Icon, Input } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .digits input {
    letter-spacing: 21px;
    font: 700 24px monospace;
    padding-left: 6px;
  }
  .digits .bx-input {
    height: 46px;
    background: repeating-linear-gradient(to right, var(--soft) 0 35px, transparent 35px 39px);
    border: 0;
    overflow: hidden;
  }
  .rail {
    margin-top: 3px;
  }

  .digits {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    21%,
    36%,
    51% {
      translate: -7px;
      background: #ffeaeb;
      color: #a11130;
    }
    28%,
    43% {
      translate: 6px;
    }
    60% {
      translate: 0;
    }
  }
  .rail i {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    29%,
    61% {
      box-shadow: 0 0 0 0 color-mix(in srgb, var(--ink) 58%, transparent);
    }
    28%,
    60%,
    91% {
      box-shadow: 0 0 0 15px transparent;
    }
  }
`
export function Scene() {
  let pin = '625193'
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <strong>Enter code</strong>
          <Icon name="mail" size={19} />
        </div>
        <div class="digits">
          <Input label="6 digits" bind:value={pin} />
        </div>
        <div class="rail">
          <i style="width:100%" />
        </div>
      </div>
    </section>
  )
}
