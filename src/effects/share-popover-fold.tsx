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
  .pad {
    display: grid;
    justify-items: start;
    gap: 16px;
  }
  .stage .surface {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4px;
    width: 312px;
    padding: 13px;
  }
  .surface:after {
    content: '';
    position: absolute;
    left: 13px;
    width: 11px;
    height: 11px;
    bottom: -5px;
    rotate: 45deg;
    background: var(--paper);
  }
  .pad > .tile {
    background: var(--ink);
    color: white;
  }
  .surface small {
    font-size: 11px;
  }
  .entry {
    animation: arrive var(--d) var(--ease) infinite both;
    animation-delay: calc(var(--n, 0) * var(--d) * 0.036);
  }
  @keyframes arrive {
    0%,
    100% {
      transform: perspective(450px) rotateX(-76deg);
      opacity: 0;
      transform-origin: top;
    }
    23% {
      transform: perspective(450px) rotateX(5deg);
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
  let ok = false
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="pad">
        <div class="surface entry">
          <div class="row">
            <span class="tile">
              <Icon name="copy" size={17} />
            </span>
            <div>
              <b>Share project</b>
              <br />
              <small>Anyone with the link</small>
            </div>
          </div>
          <Button size="sm" variant="primary" onClick={() => (ok = !ok)}>
            {ok ? 'Done' : 'Copy'}
          </Button>
        </div>
        <span class="tile focus">
          <Icon name="star" size={17} />
        </span>
      </div>
    </section>
  )
}
