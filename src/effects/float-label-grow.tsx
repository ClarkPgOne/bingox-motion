import { Input } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .field {
    position: relative;
    margin-top: 9px;
  }
  .field .bx-input {
    height: 46px;
  }
  .field b {
    position: absolute;
    left: 35px;
    top: 14px;
    background: var(--paper);
    padding: 0 5px;
    pointer-events: none;
    font-weight: 550;
    animation: label var(--d) var(--ease) infinite both;
  }
  .field:focus-within b,
  .field:has(input:not(:placeholder-shown)) b {
    animation: none;
    top: -8px;
    font-size: 12px;
    color: var(--ink);
  }
  .field i {
    position: absolute;
    height: 2px;
    bottom: 0;
    left: 2%;
    width: 96%;
    background: var(--ink);
  }
  @keyframes label {
    22%,
    82% {
      transform: translate(-24px, -22px);
      font-size: 12px;
      color: var(--ink);
    }
  }

  .field i {
    transform-origin: left;
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    10%,
    100% {
      scale: 0.03 1;
    }
    61%,
    81% {
      scale: 1 1;
    }
  }
  .panel small {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    9%,
    100% {
      transform: translateY(26px);
      opacity: 0;
    }
    29% {
      transform: translateY(-4px);
    }
    37%,
    79% {
      transform: none;
      opacity: 1;
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <div class="field">
          <Input label="Email" placeholder=" " icon="mail" />
          <b>Email</b>
          <i />
        </div>
        <small>Get weekly project updates</small>
      </div>
    </section>
  )
}
