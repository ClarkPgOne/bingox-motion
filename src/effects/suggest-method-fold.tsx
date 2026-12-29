import { Icon } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .menu {
    padding: 7px 12px;
    margin-top: 5px;
    background: var(--soft);
    border-left: 3px solid var(--ink);
  }

  .menu {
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
  .accent {
    animation-timing-function: steps(12) !important;
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    9%,
    100% {
      clip-path: inset(0 100% 0 0);
    }
    60%,
    85% {
      clip-path: inset(0);
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <div class="row" style="">
            <Icon name="code" size={17} />
            <b>client.ts</b>
          </div>
          <small>BingoX Studio</small>
        </div>
        <div class="unit mono">
          <div>
            motion.<span class="accent">start</span>
          </div>
          <div class="menu">
            <div class="row" style="">
              <Icon name="bolt" size={15} />
              start ( )
            </div>{' '}
            <small>Start timeline</small>
          </div>
        </div>
      </div>
    </section>
  )
}
