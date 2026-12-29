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
  .stage .surface {
    padding: 14px 20px;
    width: 294px;
  }
  .lane {
    position: relative;
    height: 112px;
    background: var(--bx-low);
    border-radius: 17px;
  }
  .zone,
  .mover {
    position: absolute;
    top: 5px;
    left: 5px;
    display: grid;
    place-items: center;
    border-radius: 26px;
    width: 38px;
    height: 38px;
  }
  .zone {
    border: 1px dashed var(--inktext);
    transform: translate(0, 64px);
    color: var(--inktext);
  }
  .vertical {
    display: grid;
    gap: 7px;
    padding: 34px 10px 0 67px;
  }
  .vertical:before {
    content: '';
    width: 4px;
    height: 50px;
    position: absolute;
    top: 26px;
    left: 22px;
    background: var(--border);
  }
  .mover {
    background: linear-gradient(135deg, var(--ink), color-mix(in srgb, var(--ink), #25294f 40%));
    color: white;
    animation: move var(--d) var(--ease) infinite;
    box-shadow: 0 5px 14px #10153335;
  }
  .ruler,
  .guide,
  .dots,
  .field {
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: absolute;
    inset: 0 23px;
  }
  .ruler i {
    width: 4px;
    border-radius: 3px;
    background: var(--inktext);
    opacity: 0.65;
  }
  .dots,
  .guide {
    inset: 50% 59px 50% 25px;
  }
  .dots i {
    width: 7px;
    height: 7px;
    background: var(--ink);
    border-radius: 50%;
  }
  .guide {
    border-top: 2px dashed var(--ink);
  }
  .field {
    inset: 18px;
    border-radius: 22px;
    background: linear-gradient(90deg, #12baa3, var(--ink), #ffbc56);
  }
  @keyframes move {
    0%,
    9%,
    100% {
      transform: translate(0, 0);
    }
    36% {
      transform: translate(0, 40px) scale(1.24);
    }
    62%,
    80% {
      transform: translate(0, 64px);
    }
  }
  .vertical small {
    animation: arrive var(--d) var(--ease) infinite both;
    animation-delay: calc(var(--n, 0) * var(--d) * 0.036);
  }
  @keyframes arrive {
    0%,
    100% {
      clip-path: inset(45% 50% round 20px);
      translate: 0 12px;
    }
    23% {
      clip-path: inset(0 round 4px);
      translate: 0 -1px;
      opacity: 1;
    }
    32%,
    82% {
      opacity: 1;
      transform: none;
      translate: 0;
      scale: 1;
      filter: none;
      clip-path: inset(0 round 4px);
    }
  }
  .vertical b {
    animation: selectItem var(--d) var(--ease) infinite both;
  }
  @keyframes selectItem {
    42%,
    66% {
      transform: translateY(-3px);
      filter: drop-shadow(0 3px 6px var(--soft));
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" data-scrub="y" ref={prepareUI}>
      <div class="surface">
        <div class="lane">
          <div class="vertical">
            <b>Sync inbox</b>
            <small>Swipe down</small>
            <div class="zone">
              <Icon name="reset" size={17} />
            </div>
          </div>
          <span class="mover">
            <Icon name="down" size={20} />
          </span>
        </div>
      </div>
    </section>
  )
}
