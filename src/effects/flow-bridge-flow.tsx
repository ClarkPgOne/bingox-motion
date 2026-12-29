import { Icon, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .stage .panel {
    width: 306px;
    padding: 11px 30px;
    gap: 15px;
  }
  .graph {
    position: relative;
    width: 246px;
    height: 102px;
  }
  .graph .flowNode {
    position: absolute;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 3px;
    width: 62px;
    height: 28px;
    margin: -14px 0 0 -31px;
    font-size: 12px;
    font-weight: 640;
    color: var(--inktext);
    padding: 0;
    background: var(--soft);
    border: 1px solid color-mix(in srgb, var(--ink) 42%, transparent);
    box-shadow: 0 2px 8px #20224f18;
  }

  .curve {
    stroke-dasharray: 0.065 0.035;
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    from {
      stroke-dashoffset: 0;
    }
    to {
      stroke-dashoffset: -1;
    }
  }
  .flowNode {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    22%,
    72% {
      transform: translateY(-5px) scale(1.055);
      box-shadow: 0 10px 19px #18154328;
      z-index: 3;
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <div class="row" style="">
            <Icon name="layers" size={17} />
            <b>Transfer</b>
          </div>
          <Tag dot tone="primary">
            Running
          </Tag>
        </div>
        <div class="graph">
          <svg viewBox="0 0 246 96" width="246" height="96" fill="none" style="overflow:visible">
            <path
              class="base"
              d="M18 73Q33 17 123 20T228 73"
              pathLength="1"
              stroke="var(--border)"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              class="curve"
              d="M18 73Q33 17 123 20T228 73"
              pathLength="1"
              stroke="var(--ink)"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <div
            class="unit flowNode"
            style="left:18px;top:73px;animation-delay:calc(var(--d)*0)!important"
          >
            <Icon name="grid" size={15} />
            Desk
          </div>
          <div
            class="unit flowNode"
            style="left:123px;top:20px;animation-delay:calc(var(--d)*0.085)!important"
          >
            <Icon name="layers" size={15} />
            Cloud
          </div>
          <div
            class="unit flowNode"
            style="left:228px;top:73px;animation-delay:calc(var(--d)*0.17)!important"
          >
            <Icon name="grid" size={15} />
            Device
          </div>
        </div>
      </div>
    </section>
  )
}
