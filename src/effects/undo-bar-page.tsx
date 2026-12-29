import { Icon, Button } from '@bingox/ui'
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
  .surface .rail i {
    animation: charge var(--d) var(--ease) infinite;
  }
  @keyframes charge {
    0%,
    100% {
      scale: 0.03 1;
    }
    55%,
    78% {
      scale: 1 1;
    }
  }
  .stage .surface {
    width: 318px;
    gap: 12px;
  }
  .stage .disc {
    width: 34px;
    height: 34px;
  }
  .split b {
    font-size: 13px;
  }
  .surface .rail {
    height: 4px;
  }
  .disc svg {
    animation: nudge calc(var(--d) * 0.5) ease-in-out infinite;
  }
  @keyframes nudge {
    50% {
      rotate: -115deg;
    }
  }
  .surface .rail i {
    animation-name: drain;
  }
  @keyframes drain {
    0%,
    22% {
      scale: 1 1;
    }
    90%,
    100% {
      scale: 0 1;
    }
  }
  .surface {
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
    40%,
    66% {
      scale: 1.035;
      filter: brightness(1.1) saturate(1.6);
    }
  }
`
export function Scene() {
  let done = false
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="surface">
        <div class="split">
          <span class="row">
            <span class="disc focus">
              <Icon name="reset" size={20} />
            </span>
            <b>Note removed</b>
          </span>
          <Button variant="primary" size="sm" onClick={() => (done = !done)}>
            {done ? 'Done' : 'Undo'}
          </Button>
        </div>
        <div class="rail">
          <i style="width:100%" />
        </div>
      </div>
    </section>
  )
}
