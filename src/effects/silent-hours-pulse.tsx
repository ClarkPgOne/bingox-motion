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
  @keyframes orbit {
    from {
      transform: rotate(0) translateY(-38px);
    }
    to {
      transform: rotate(360deg) translateY(-38px);
    }
  }
  .halo .disc svg {
    animation: turn calc(var(--d) / 2) ease-in-out infinite;
  }
  @keyframes turn {
    50% {
      translate: 0 -4px;
      rotate: -20deg;
    }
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
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="surface">
        <div class="center halo">
          <i style="--i:0" />
          <i style="--i:1" />
          <i style="--i:2" />
          <i style="--i:3" />
          <i style="--i:4" />
          <i style="--i:5" />
          <i style="--i:6" />
          <i style="--i:7" />
          <span class="disc entry">
            <Icon name="moon" size={26} />
          </span>
        </div>
        <div class="split">
          <b>Quiet hours</b>
          <span class="focus">
            <Tag dot tone="primary">
              Until 8 AM
            </Tag>
          </span>
        </div>
      </div>
    </section>
  )
}
