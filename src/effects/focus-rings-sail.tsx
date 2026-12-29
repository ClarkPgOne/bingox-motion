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
      stroke-dashoffset: 440;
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
      scale: 1 0;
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
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="surface">
        <div class="split">
          <b class="row">
            <Icon name="sun" size={17} />
            Focus
          </b>
          <b class="focus">84 min</b>
        </div>
        <div class="plot entry">
          <span class="ring" style="--n:0;--a:79%;--t:var(--inktext)" />
          <span class="ring" style="--n:1;--a:61%;--t:#24b99d" />
          <span class="ring" style="--n:2;--a:42%;--t:#f39941" />
        </div>
      </div>
    </section>
  )
}
