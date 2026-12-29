import { Icon, Tag } from '@bingox/ui'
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
  .halo {
    height: 81px;
    position: relative;
  }
  .halo i {
    position: absolute;
    background: var(--inktext);
    border-radius: 50%;
    width: 5px;
    height: 5px;
    animation: orbit var(--d) linear infinite;
    animation-delay: calc(var(--i) * var(--d) * -0.125);
  }
  .halo .disc {
    width: 54px;
    height: 54px;
  }
  .halo i {
    background: none;
    border: 2px solid var(--ink);
    width: 50px;
    height: 50px;
    animation-delay: calc(var(--i) * var(--d) * -0.333);
  }
  @keyframes orbit {
    0% {
      scale: 0.72;
    }
    100% {
      opacity: 0;
      scale: 1.85;
    }
  }
  .halo .disc svg {
    animation: turn calc(var(--d) / 2) ease-in-out infinite;
  }
  @keyframes turn {
    50% {
      scale: 1.22;
    }
  }
  .entry {
    animation: arrive var(--d) var(--ease) infinite both;
    animation-delay: calc(var(--n, 0) * var(--d) * 0.036);
  }
  @keyframes arrive {
    0%,
    100% {
      translate: 0 16px;
      opacity: 0;
      transform: rotate(4deg);
    }
    23% {
      translate: 0 -2px;
      transform: rotate(-0.4deg);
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
    42%,
    66% {
      transform: translateY(-3px);
      filter: drop-shadow(0 3px 6px var(--soft));
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="surface">
        <div class="center halo">
          <i style="--i:0" />
          <i style="--i:1" />
          <i style="--i:2" />
          <span class="disc entry">
            <Icon name="bolt" size={26} />
          </span>
        </div>
        <div class="split">
          <b>Connecting</b>
          <span class="focus">
            <Tag dot tone="primary">
              Searching
            </Tag>
          </span>
        </div>
      </div>
    </section>
  )
}
