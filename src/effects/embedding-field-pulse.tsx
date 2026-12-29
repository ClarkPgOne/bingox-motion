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
    animation: signal calc(var(--d) / 2) ease-in-out infinite;
    animation-delay: calc(var(--n) * var(--d) * -0.027);
  }
  @keyframes signal {
    0%,
    100% {
      scale: 0.2;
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
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="surface">
        <div class="split">
          <b class="row">
            <Icon name="bolt" size={17} />
            Matches
          </b>
          <Tag dot tone="primary">
            3 docs
          </Tag>
        </div>
        <div class="signal entry">
          <i style="--n:0;width:6px;height:6px;translate:0px 0px;rotate:0deg" />
          <i style="--n:1;width:6px;height:6px;translate:13px 8px;rotate:7deg" />
          <i style="--n:2;width:6px;height:6px;translate:20px 15px;rotate:14deg" />
          <i style="--n:3;width:6px;height:6px;translate:17px 18px;rotate:21deg" />
          <i style="--n:4;width:6px;height:6px;translate:5px 17px;rotate:28deg" />
          <i style="--n:5;width:6px;height:6px;translate:-9px 13px;rotate:35deg" />
          <i style="--n:0;width:6px;height:6px;translate:-20px 5px;rotate:42deg" />
          <i style="--n:1;width:6px;height:6px;translate:-21px -4px;rotate:49deg" />
          <i style="--n:2;width:6px;height:6px;translate:-11px -12px;rotate:56deg" />
          <i style="--n:3;width:6px;height:6px;translate:3px -18px;rotate:63deg" />
          <i style="--n:4;width:6px;height:6px;translate:16px -19px;rotate:70deg" />
          <i style="--n:5;width:6px;height:6px;translate:20px -17px;rotate:77deg" />
          <i style="--n:0;width:6px;height:6px;translate:15px -11px;rotate:84deg" />
          <i style="--n:1;width:6px;height:6px;translate:2px -2px;rotate:91deg" />
          <i style="--n:2;width:6px;height:6px;translate:-13px 7px;rotate:98deg" />
          <i style="--n:3;width:6px;height:6px;translate:-21px 14px;rotate:105deg" />
          <i style="--n:4;width:6px;height:6px;translate:-19px 18px;rotate:112deg" />
          <i style="--n:5;width:6px;height:6px;translate:-8px 18px;rotate:119deg" />
          <i style="--n:0;width:6px;height:6px;translate:6px 14px;rotate:126deg" />
          <i style="--n:1;width:6px;height:6px;translate:18px 6px;rotate:133deg" />
          <i style="--n:2;width:6px;height:6px;translate:20px -3px;rotate:140deg" />
          <i style="--n:3;width:6px;height:6px;translate:12px -11px;rotate:147deg" />
          <i style="--n:4;width:6px;height:6px;translate:-2px -17px;rotate:154deg" />
          <i style="--n:5;width:6px;height:6px;translate:-15px -19px;rotate:161deg" />
          <i style="--n:0;width:6px;height:6px;translate:-21px -18px;rotate:168deg" />
          <i style="--n:1;width:6px;height:6px;translate:-17px -12px;rotate:175deg" />
        </div>
        <span class="row">
          <Icon name="layers" size={17} />
          <b class="focus">Vector index</b>
        </span>
      </div>
    </section>
  )
}
