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
      rotate: y 62deg;
    }
    52% {
      rotate: y 0deg;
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
      transform: translate(25px, -9px) rotate(8deg) scale(0.84);
      opacity: 0;
    }
    23% {
      transform: translate(-2px, 1px) rotate(-1deg) scale(1.01);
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
            Render
          </b>
          <Tag dot tone="primary">
            Preview
          </Tag>
        </div>
        <div class="signal entry">
          <div class="tiles">
            <i style="--n:0;width:21px;height:12px;background:hsl(180 80% 70%)" />
            <i style="--n:1;width:21px;height:12px;background:hsl(183 80% 58%)" />
            <i style="--n:2;width:21px;height:12px;background:hsl(186 80% 34%)" />
            <i style="--n:3;width:21px;height:12px;background:hsl(189 80% 20%)" />
            <i style="--n:4;width:21px;height:12px;background:hsl(192 80% 28%)" />
            <i style="--n:5;width:21px;height:12px;background:hsl(195 80% 52%)" />
            <i style="--n:6;width:21px;height:12px;background:hsl(198 80% 69%)" />
            <i style="--n:0;width:21px;height:12px;background:hsl(201 80% 63%)" />
            <i style="--n:1;width:21px;height:12px;background:hsl(204 80% 41%)" />
            <i style="--n:2;width:21px;height:12px;background:hsl(207 80% 22%)" />
            <i style="--n:3;width:21px;height:12px;background:hsl(210 80% 24%)" />
            <i style="--n:4;width:21px;height:12px;background:hsl(213 80% 45%)" />
            <i style="--n:5;width:21px;height:12px;background:hsl(216 80% 66%)" />
            <i style="--n:6;width:21px;height:12px;background:hsl(219 80% 67%)" />
            <i style="--n:0;width:21px;height:12px;background:hsl(222 80% 48%)" />
            <i style="--n:1;width:21px;height:12px;background:hsl(225 80% 26%)" />
            <i style="--n:2;width:21px;height:12px;background:hsl(228 80% 21%)" />
            <i style="--n:3;width:21px;height:12px;background:hsl(231 80% 38%)" />
            <i style="--n:4;width:21px;height:12px;background:hsl(234 80% 61%)" />
            <i style="--n:5;width:21px;height:12px;background:hsl(237 80% 69%)" />
          </div>
        </div>
        <span class="row">
          <Icon name="home" size={17} />
          <b class="focus">Coastal blue</b>
        </span>
      </div>
    </section>
  )
}
