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
  .signal {
    height: 64px;
    display: flex;
    position: relative;
    align-items: center;
    justify-content: center;
    gap: 3px;
  }
  .signal i {
    width: 4px;
    border-radius: 4px;
    background: linear-gradient(var(--inktext), #32d3d1);
    animation: signal calc(var(--d) / 1) ease-in-out infinite;
    animation-delay: calc(var(--n) * var(--d) * -0.027);
  }
  @keyframes signal {
    0%,
    100% {
      scale: 0.35 1;
    }
    52% {
      filter: brightness(1.25);
      scale: 1;
    }
  }
  .tiles {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 2px;
  }
  .photo {
    width: 112px;
    height: 64px;
    background:
      radial-gradient(circle at 70% 33%, #ffc58e 10%, transparent 11%),
      linear-gradient(135deg, transparent 36%, #128076 37% 55%, transparent 56%),
      linear-gradient(25deg, #2b4485 40%, #7ecefd 41%);
    border-radius: 9px;
    overflow: hidden;
  }
  .photo em {
    display: block;
    width: 100%;
    height: 2px;
    box-shadow: 0 0 8px 2px cyan;
    background: white;
    animation: scan calc(var(--d) / 2) infinite alternate;
  }
  @keyframes scan {
    to {
      translate: 0 61px;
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
    34%,
    66% {
      box-shadow: 0 0 0 5px var(--soft);
      filter: brightness(1.18);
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
            Compose
          </b>
          <Tag dot tone="primary">
            Writing
          </Tag>
        </div>
        <div class="signal entry">
          <i style="--n:0;width:18px;height:28px;opacity:0.42" />
          <i style="--n:1;width:25px;height:28px;opacity:0.52" />
          <i style="--n:2;width:32px;height:28px;opacity:0.62" />
          <i style="--n:3;width:39px;height:28px;opacity:0.72" />
          <i style="--n:4;width:23px;height:28px;opacity:0.8200000000000001" />
          <i style="--n:5;width:30px;height:28px;opacity:0.9199999999999999" />
        </div>
        <span class="row">
          <Icon name="box" size={17} />
          <b class="focus">A quiet night by the sea</b>
        </span>
      </div>
    </section>
  )
}
