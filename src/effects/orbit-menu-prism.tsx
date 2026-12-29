import { Icon } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .orbit,
  .orbit span {
    display: grid;
    place-items: center;
    border-radius: 100%;
    position: relative;
  }
  .orbit {
    width: 50px;
    height: 50px;
    background: var(--ink);
    color: white;
    box-shadow:
      0 0 0 43px var(--soft),
      0 0 0 44px var(--border);
  }
  .orbit span {
    position: absolute;
    margin: -18px;
    width: 36px;
    height: 36px;
    background: var(--paper);
    color: var(--inktext);
  }
  .entry {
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
  .orbit > svg {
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
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="orbit">
        <Icon name="grid" size={22} />
        <span class="entry" style="--n:0;left:97px;top:25px">
          <Icon name="user" size={17} />
        </span>
        <span class="entry" style="--n:1;left:25.000000000000004px;top:93px">
          <Icon name="star" size={17} />
        </span>
        <span class="entry" style="--n:2;left:-47px;top:25.000000000000007px">
          <Icon name="home" size={17} />
        </span>
        <span class="entry" style="--n:3;left:24.999999999999986px;top:-43px">
          <Icon name="settings" size={17} />
        </span>
      </div>
    </section>
  )
}
