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
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="surface">
        <div class="split">
          <b class="row">
            <Icon name="bolt" size={17} />
            Commits
          </b>
          <b class="focus">492</b>
        </div>
        <div class="plot entry">
          <div class="heat">
            <i style="--n:0;opacity:0.99" />
            <i style="--n:0.25;opacity:0.19" />
            <i style="--n:0.5;opacity:0.38" />
            <i style="--n:0.75;opacity:0.75" />
            <i style="--n:1;opacity:0.17" />
            <i style="--n:1.25;opacity:0.79" />
            <i style="--n:1.5;opacity:0.35" />
            <i style="--n:1.75;opacity:0.19" />
            <i style="--n:2;opacity:0.99" />
            <i style="--n:2.25;opacity:0.18" />
            <i style="--n:2.5;opacity:0.42" />
            <i style="--n:2.75;opacity:0.71" />
            <i style="--n:3;opacity:0.17" />
            <i style="--n:3.25;opacity:0.83" />
            <i style="--n:3.5;opacity:0.32" />
            <i style="--n:3.75;opacity:0.20" />
            <i style="--n:4;opacity:0.98" />
            <i style="--n:4.25;opacity:0.18" />
            <i style="--n:0;opacity:0.46" />
            <i style="--n:0.25;opacity:0.67" />
            <i style="--n:0.5;opacity:0.17" />
            <i style="--n:0.75;opacity:0.86" />
            <i style="--n:1;opacity:0.29" />
            <i style="--n:1.25;opacity:0.22" />
            <i style="--n:1.5;opacity:0.97" />
            <i style="--n:1.75;opacity:0.17" />
            <i style="--n:2;opacity:0.50" />
            <i style="--n:2.25;opacity:0.62" />
            <i style="--n:2.5;opacity:0.17" />
            <i style="--n:2.75;opacity:0.90" />
            <i style="--n:3;opacity:0.27" />
            <i style="--n:3.25;opacity:0.23" />
            <i style="--n:3.5;opacity:0.95" />
            <i style="--n:3.75;opacity:0.17" />
            <i style="--n:4;opacity:0.54" />
            <i style="--n:4.25;opacity:0.58" />
            <i style="--n:0;opacity:0.17" />
            <i style="--n:0.25;opacity:0.92" />
            <i style="--n:0.5;opacity:0.25" />
            <i style="--n:0.75;opacity:0.25" />
            <i style="--n:1;opacity:0.92" />
            <i style="--n:1.25;opacity:0.17" />
            <i style="--n:1.5;opacity:0.58" />
            <i style="--n:1.75;opacity:0.54" />
            <i style="--n:2;opacity:0.17" />
            <i style="--n:2.25;opacity:0.95" />
            <i style="--n:2.5;opacity:0.23" />
            <i style="--n:2.75;opacity:0.27" />
            <i style="--n:3;opacity:0.90" />
            <i style="--n:3.25;opacity:0.17" />
            <i style="--n:3.5;opacity:0.62" />
            <i style="--n:3.75;opacity:0.50" />
            <i style="--n:4;opacity:0.17" />
            <i style="--n:4.25;opacity:0.97" />
            <i style="--n:0;opacity:0.22" />
            <i style="--n:0.25;opacity:0.29" />
            <i style="--n:0.5;opacity:0.87" />
            <i style="--n:0.75;opacity:0.17" />
            <i style="--n:1;opacity:0.67" />
            <i style="--n:1.25;opacity:0.46" />
            <i style="--n:1.5;opacity:0.18" />
            <i style="--n:1.75;opacity:0.98" />
            <i style="--n:2;opacity:0.20" />
            <i style="--n:2.25;opacity:0.32" />
            <i style="--n:2.5;opacity:0.83" />
            <i style="--n:2.75;opacity:0.17" />
            <i style="--n:3;opacity:0.71" />
            <i style="--n:3.25;opacity:0.42" />
            <i style="--n:3.5;opacity:0.18" />
            <i style="--n:3.75;opacity:0.99" />
            <i style="--n:4;opacity:0.19" />
            <i style="--n:4.25;opacity:0.35" />
            <i style="--n:0;opacity:0.79" />
            <i style="--n:0.25;opacity:0.17" />
            <i style="--n:0.5;opacity:0.75" />
            <i style="--n:0.75;opacity:0.38" />
            <i style="--n:1;opacity:0.19" />
            <i style="--n:1.25;opacity:0.99" />
            <i style="--n:1.5;opacity:0.19" />
            <i style="--n:1.75;opacity:0.38" />
            <i style="--n:2;opacity:0.75" />
            <i style="--n:2.25;opacity:0.17" />
            <i style="--n:2.5;opacity:0.79" />
            <i style="--n:2.75;opacity:0.35" />
            <i style="--n:3;opacity:0.19" />
            <i style="--n:3.25;opacity:0.99" />
            <i style="--n:3.5;opacity:0.18" />
            <i style="--n:3.75;opacity:0.42" />
            <i style="--n:4;opacity:0.71" />
            <i style="--n:4.25;opacity:0.17" />
          </div>
        </div>
      </div>
    </section>
  )
}
