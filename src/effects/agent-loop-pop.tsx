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
    animation: signal calc(var(--d) / 4) ease-in-out infinite;
    animation-delay: calc(var(--n) * var(--d) * -0.027);
  }
  @keyframes signal {
    0%,
    100% {
      opacity: 0.2;
      scale: 0.55;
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
      scale: 0.63;
      opacity: 0;
    }
    23% {
      scale: 1.025;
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
        <div class="split">
          <b class="row">
            <Icon name="bolt" size={17} />
            Agent
          </b>
          <Tag dot tone="primary">
            Step 3
          </Tag>
        </div>
        <div class="signal entry">
          <i style="position:absolute;--n:0;transform:rotate(0deg) translateY(21px);width:6px;height:12px" />
          <i style="position:absolute;--n:1;transform:rotate(36deg) translateY(21px);width:6px;height:12px" />
          <i style="position:absolute;--n:2;transform:rotate(72deg) translateY(21px);width:6px;height:12px" />
          <i style="position:absolute;--n:3;transform:rotate(108deg) translateY(21px);width:6px;height:12px" />
          <i style="position:absolute;--n:4;transform:rotate(144deg) translateY(21px);width:6px;height:12px" />
          <i style="position:absolute;--n:5;transform:rotate(180deg) translateY(21px);width:6px;height:12px" />
          <i style="position:absolute;--n:6;transform:rotate(216deg) translateY(21px);width:6px;height:12px" />
          <i style="position:absolute;--n:7;transform:rotate(252deg) translateY(21px);width:6px;height:12px" />
          <i style="position:absolute;--n:8;transform:rotate(288deg) translateY(21px);width:6px;height:12px" />
          <i style="position:absolute;--n:9;transform:rotate(324deg) translateY(21px);width:6px;height:12px" />
        </div>
        <span class="row">
          <Icon name="mail" size={17} />
          <b class="focus">Check sources</b>
        </span>
      </div>
    </section>
  )
}
