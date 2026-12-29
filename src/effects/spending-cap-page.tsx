import { Icon } from '@bingox/ui'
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
  input {
    width: 100%;
    accent-color: var(--ink);
  }
  .surface strong {
    font-size: 21px;
    color: var(--inktext);
  }
  .entry {
    animation: arrive var(--d) var(--ease) infinite both;
    animation-delay: calc(var(--n, 0) * var(--d) * 0.036);
  }
  @keyframes arrive {
    0%,
    100% {
      transform: perspective(600px) rotateY(84deg);
      opacity: 0;
      transform-origin: left;
    }
    23% {
      transform: perspective(600px) rotateY(-6deg);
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
  .focus {
    animation: selectItem var(--d) var(--ease) infinite both;
  }
  @keyframes selectItem {
    0%,
    18%,
    100% {
      clip-path: inset(0 95% 0 0);
      opacity: 0.35;
    }
    40%,
    66% {
      clip-path: inset(0 -3px 0 -3px);
      opacity: 1;
    }
  }
`
export function Scene() {
  let cost = 640
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="surface">
        <div class="split">
          <b class="row">
            <Icon name="settings" size={17} />
            Monthly cap
          </b>
          <strong class="focus">$ {cost}</strong>
        </div>
        <input
          class="entry"
          aria-label="Monthly cap"
          type="range"
          min="0"
          max="1000"
          step="10"
          value={cost}
          onInput={(e) => (cost = +e.currentTarget.value)}
        />
        <div class="split">
          <small>$0</small>
          <small>$1,000</small>
        </div>
      </div>
    </section>
  )
}
