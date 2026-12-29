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
  .plot {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 86px;
    color: var(--inktext);
    background: repeating-linear-gradient(to bottom, transparent 0 20px, var(--border) 20px 21px);
  }
  .plot .mesh {
    opacity: 0.24;
    stroke-width: 1px;
  }
  .plot .line {
    stroke-dasharray: 440;
    animation: trace var(--d) var(--ease) infinite;
    filter: drop-shadow(0 4px 4px var(--soft));
  }
  @keyframes trace {
    0%,
    100% {
      stroke-dashoffset: -440;
    }
    55%,
    84% {
      stroke-dashoffset: 0;
    }
  }
  .plot i {
    width: 12px;
    border-radius: 4px;
    background: var(--ink);
    display: block;
    animation: grow var(--d) var(--ease) infinite both;
    animation-delay: calc(var(--n) * var(--d) * 0.035);
  }
  @keyframes grow {
    0%,
    100% {
      scale: 0 0;
    }
    42%,
    75% {
      scale: 1 1;
    }
  }
  .plot em {
    background: inherit;
    width: 1px;
    height: calc(100% + 15px);
    display: block;
    position: relative;
    top: -8px;
    left: 5px;
  }
  .heat {
    display: grid;
    grid-template-columns: repeat(18, 1fr);
    gap: 2px;
  }
  .heat i {
    height: 12px;
    border-radius: 3px;
  }
  .ring {
    position: absolute;
    left: 50%;
    translate: -50% 0;
    width: calc(84px - 20px * var(--n));
    aspect-ratio: 1;
    mask: radial-gradient(closest-side, transparent calc(100% - 8px), black calc(100% - 7px));
    background: conic-gradient(var(--t) var(--a), var(--soft) 0);
    border-radius: 50%;
    animation: wind var(--d) var(--ease) infinite;
  }
  @keyframes wind {
    0%,
    100% {
      rotate: calc(80deg + var(--n) * 90deg);
      scale: 0.4;
    }
    55%,
    79% {
      rotate: 360deg;
      scale: 1;
    }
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
    42%,
    66% {
      transform: translateY(-3px);
      filter: drop-shadow(0 3px 6px var(--soft));
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="surface">
        <div class="split">
          <b class="row">
            <Icon name="bolt" size={17} />
            Close
          </b>
          <b class="focus">$192.48</b>
        </div>
        <div class="plot entry">
          <i style="--n:0;width:10px;height:10px;translate:0 0px;background:#f6637e">
            <em />
          </i>
          <i style="--n:1;width:10px;height:17px;translate:0 -15px;background:#18b795">
            <em />
          </i>
          <i style="--n:2;width:10px;height:24px;translate:0 -20px;background:#18b795">
            <em />
          </i>
          <i style="--n:3;width:10px;height:31px;translate:0 -15px;background:#f6637e">
            <em />
          </i>
          <i style="--n:4;width:10px;height:10px;translate:0 -1px;background:#18b795">
            <em />
          </i>
          <i style="--n:0;width:10px;height:17px;translate:0 13px;background:#18b795">
            <em />
          </i>
          <i style="--n:1;width:10px;height:24px;translate:0 19px;background:#f6637e">
            <em />
          </i>
          <i style="--n:2;width:10px;height:31px;translate:0 14px;background:#18b795">
            <em />
          </i>
          <i style="--n:3;width:10px;height:10px;translate:0 0px;background:#18b795">
            <em />
          </i>
          <i style="--n:4;width:10px;height:17px;translate:0 -14px;background:#f6637e">
            <em />
          </i>
          <i style="--n:0;width:10px;height:24px;translate:0 -20px;background:#18b795">
            <em />
          </i>
          <i style="--n:1;width:10px;height:31px;translate:0 -15px;background:#18b795">
            <em />
          </i>
          <i style="--n:2;width:10px;height:10px;translate:0 -1px;background:#f6637e">
            <em />
          </i>
          <i style="--n:3;width:10px;height:17px;translate:0 13px;background:#18b795">
            <em />
          </i>
        </div>
      </div>
    </section>
  )
}
