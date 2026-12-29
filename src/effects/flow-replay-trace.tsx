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
    stroke-dasharray: 1;
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    9%,
    100% {
      stroke-dashoffset: 1;
    }
    58%,
    81% {
      stroke-dashoffset: 0;
    }
  }
  .flowNode {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    29%,
    69% {
      scale: 1.21;
      filter: contrast(1.22);
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <div class="row" style="">
            <Icon name="layers" size={17} />
            <b>Replay</b>
          </div>
          <Tag dot tone="primary">
            Running
          </Tag>
        </div>
        <div class="graph">
          <svg viewBox="0 0 246 96" width="246" height="96" fill="none" style="overflow:visible">
            <path
              class="base"
              d="M24 16H212V79H24"
              pathLength="1"
              stroke="var(--border)"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              class="curve"
              d="M24 16H212V79H24"
              pathLength="1"
              stroke="var(--ink)"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <div
            class="unit flowNode"
            style="left:24px;top:16px;animation-delay:calc(var(--d)*0)!important"
          >
            <Icon name="compass" size={15} />
            Input
          </div>
          <div
            class="unit flowNode"
            style="left:212px;top:16px;animation-delay:calc(var(--d)*0.085)!important"
          >
            <Icon name="edit" size={15} />
            Map
          </div>
          <div
            class="unit flowNode"
            style="left:212px;top:79px;animation-delay:calc(var(--d)*0.17)!important"
          >
            <Icon name="table" size={15} />
            Stats
          </div>
          <div
            class="unit flowNode"
            style="left:24px;top:79px;animation-delay:calc(var(--d)*0.255)!important"
          >
            <Icon name="box" size={15} />
            Out
          </div>
        </div>
      </div>
    </section>
  )
}
