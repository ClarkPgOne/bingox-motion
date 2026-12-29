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
    border-radius: 50%;
    background: linear-gradient(var(--inktext), #32d3d1);
    animation: signal calc(var(--d) / 2) ease-in-out infinite;
    animation-delay: calc(var(--n) * var(--d) * -0.027);
  }
  @keyframes signal {
    0%,
    100% {
      translate: 0 -4px;
      scale: 0.68;
    }
    52% {
      translate: 0 0;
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
      clip-path: circle(0% at 8% 60%);
    }
    23% {
      clip-path: circle(125% at 8% 60%);
      opacity: 1;
    }
    32%,
    82% {
      opacity: 1;
      transform: none;
      translate: 0;
      scale: 1;
      filter: none;
      clip-path: circle(125% at 8% 60%);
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
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="surface">
        <div class="split">
          <b class="row">
            <Icon name="bolt" size={17} />
            Mixer
          </b>
          <Tag dot tone="primary">
            Blending
          </Tag>
        </div>
        <div class="signal entry">
          <i style="--n:0;width:52px;height:52px;margin:0 -10px;opacity:.7;background:#2ed4de" />
          <i style="--n:1;width:52px;height:52px;margin:0 -10px;opacity:.7;background:var(--ink)" />
          <i style="--n:2;width:52px;height:52px;margin:0 -10px;opacity:.7;background:#dc5dfa" />
        </div>
        <span class="row">
          <Icon name="book" size={17} />
          <b class="focus">Style + depth</b>
        </span>
      </div>
    </section>
  )
}
