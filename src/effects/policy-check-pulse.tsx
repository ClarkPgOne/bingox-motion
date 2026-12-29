import { Checkbox, Button } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .stage .surface {
    position: relative;
    width: 288px;
    padding: 15px 16px;
    background: var(--paper);
    border: 1px solid var(--border);
    border-radius: 18px;
    box-shadow: 0 13px 34px #15234324;
    display: grid;
    gap: 10px;
  }
  .surface b,
  .surface small {
    white-space: nowrap;
  }

  .entry {
    animation: arrive var(--d) var(--ease) infinite both;
    animation-delay: calc(var(--n, 0) * var(--d) * 0.036);
  }
  @keyframes arrive {
    0%,
    100% {
      filter: blur(5px);
      opacity: 0;
      scale: 1.05;
    }
    23% {
      filter: blur(0) brightness(1.16);
      scale: 0.99;
      opacity: 1;
    }
    32%,
    82% {
      opacity: 1;
      transform: none;
      translate: 0;
      scale: 1;
      filter: none;
      clip-path: none;
    }
  }
  .surface .bx-btn {
    animation: selectItem var(--d) var(--ease) infinite both;
  }
  @keyframes selectItem {
    34%,
    66% {
      box-shadow: 0 0 0 5px var(--soft);
      filter: brightness(1.18);
    }
  }
`
export function Scene() {
  let accepted = false
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="surface">
        <div class="entry">
          <Checkbox bind:value={accepted}>I agree to the terms</Checkbox>
        </div>
        <div class="split">
          <small>{accepted ? 'Ready' : 'Consent required'}</small>
          <Button variant="primary" size="sm" disabled={!accepted}>
            Continue
          </Button>
        </div>
      </div>
    </section>
  )
}
