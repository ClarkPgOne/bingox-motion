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
    width: 74px;
    height: 28px;
    margin: -14px 0 0 -37px;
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
    25%,
    72% {
      background: var(--soft);
      color: var(--inktext);
      box-shadow: inset 4px 0 0 var(--ink);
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
            <b>Parallel tasks</b>
          </div>
          <Tag dot tone="primary">
            Running
          </Tag>
        </div>
        <div class="graph">
          <svg viewBox="0 0 246 96" width="246" height="96" fill="none" style="overflow:visible">
            <path
              class="base"
              d="M18 46C80 46 47 15 120 15S166 46 225 46M18 46C82 46 64 78 120 78S170 46 225 46"
              pathLength="1"
              stroke="var(--border)"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              class="curve"
              d="M18 46C80 46 47 15 120 15S166 46 225 46M18 46C82 46 64 78 120 78S170 46 225 46"
              pathLength="1"
              stroke="var(--ink)"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <div
            class="unit flowNode"
            style="left:18px;top:46px;animation-delay:calc(var(--d)*0)!important"
          >
            <Icon name="bolt" size={15} />
            Request
          </div>
          <div
            class="unit flowNode"
            style="left:120px;top:15px;animation-delay:calc(var(--d)*0.085)!important"
          >
            <Icon name="folder" size={15} />
            Fetch
          </div>
          <div
            class="unit flowNode"
            style="left:120px;top:78px;animation-delay:calc(var(--d)*0.17)!important"
          >
            <Icon name="code" size={15} />
            Parse
          </div>
          <div
            class="unit flowNode"
            style="left:225px;top:46px;animation-delay:calc(var(--d)*0.255)!important"
          >
            <Icon name="layers" size={15} />
            Merge
          </div>
        </div>
      </div>
    </section>
  )
}
