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
  .stage .surface {
    padding: 14px 20px;
    width: 294px;
  }
  .lane {
    position: relative;
    height: 65px;
    background: var(--bx-low);
    border-radius: 17px;
    margin-top: 5px;
  }
  .zone,
  .mover {
    position: absolute;
    top: 13px;
    left: 5px;
    display: grid;
    place-items: center;
    border-radius: 12px;
    width: 38px;
    height: 38px;
  }
  .zone {
    border: 1px dashed var(--inktext);
    transform: translate(204px, 0);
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
      transform: translate(110px, -16px) rotate(-18deg);
    }
    62%,
    80% {
      transform: translate(204px, 0);
    }
  }
  .split small {
    animation: arrive var(--d) var(--ease) infinite both;
    animation-delay: calc(var(--n, 0) * var(--d) * 0.036);
  }
  @keyframes arrive {
    0%,
    100% {
      clip-path: polygon(0 0, 0 0, -20% 100%, 0 100%);
      filter: brightness(1.8);
    }
    23% {
      clip-path: polygon(0 0, 135% 0, 110% 100%, 0 100%);
      filter: brightness(1);
      opacity: 1;
    }
    32%,
    82% {
      opacity: 1;
      transform: none;
      translate: 0;
      scale: 1;
      filter: none;
      clip-path: polygon(0 0, 135% 0, 110% 100%, 0 100%);
    }
  }
  .split b {
    animation: selectItem var(--d) var(--ease) infinite both;
  }
  @keyframes selectItem {
    46%,
    66% {
      filter: brightness(1.18);
      outline: 2px solid var(--inktext);
      outline-offset: 2px;
      border-radius: 7px;
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" data-scrub="x" ref={prepareUI}>
      <div class="surface">
        <div class="split">
          <b class="row">
            <Icon name="sun" size={17} />
            Color ramp
          </b>
          <small>Drag right</small>
        </div>
        <div class="lane">
          <div class="field" />
          <span class="mover">
            <Icon name="palette" size={20} />
          </span>
        </div>
        <div class="rail">
          <i style="width:92%" />
        </div>
      </div>
    </section>
  )
}
