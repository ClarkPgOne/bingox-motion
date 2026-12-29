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
  .surface .entry {
    min-height: 34px;
    padding: 0 6px;
    font-size: 13px;
  }
  .entry:nth-child(2) {
    border-radius: 8px;
    background: var(--soft);
  }
  .row i {
    display: block;
    width: 23px;
    height: 23px;
    border-radius: 50%;
  }
  .entry {
    animation: arrive var(--d) var(--ease) infinite both;
    animation-delay: calc(var(--n, 0) * var(--d) * 0.036);
  }
  @keyframes arrive {
    0%,
    100% {
      clip-path: circle(0% at 8% 60%);
    }
    23% {
      clip-path: circle(125% at 8% 60%);
      opacity: 1;
    }
    32%,
    82% {
      opacity: 1;
      transform: none;
      translate: 0;
      scale: 1;
      filter: none;
      clip-path: circle(125% at 8% 60%);
    }
  }
  .entry:nth-child(2) > :last-child {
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
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="surface">
        <div class="split entry" style="--n:0">
          <span class="row">
            <Icon name="book" size={17} />
            Light theory
          </span>
          <div style="width:78px">
            <div class="rail">
              <i style="width:66%" />
            </div>
          </div>
        </div>
        <div class="split entry" style="--n:1">
          <span class="row">
            <Icon name="book" size={17} />
            Prototyping
          </span>
          <div style="width:78px">
            <div class="rail">
              <i style="width:48%" />
            </div>
          </div>
        </div>
        <div class="split entry" style="--n:2">
          <span class="row">
            <Icon name="book" size={17} />
            Grid systems
          </span>
          <div style="width:78px">
            <div class="rail">
              <i style="width:91%" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
