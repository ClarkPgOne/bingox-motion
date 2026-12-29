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
    stroke-dasharray: 1;
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    100% {
      stroke-dashoffset: 1;
    }
    26% {
      stroke-dashoffset: 0.3;
    }
    40% {
      stroke-dashoffset: 0.65;
    }
    64%,
    78% {
      stroke-dashoffset: 0;
    }
  }
  .flowNode {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    100% {
      transform: translateX(-45px) rotate(-180deg) scale(0.45);
      opacity: 0;
    }
    35%,
    75% {
      transform: none;
      opacity: 1;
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
            <b>Retry</b>
          </div>
          <Tag dot tone="warning">
            Retrying
          </Tag>
        </div>
        <div class="graph">
          <svg viewBox="0 0 246 96" width="246" height="96" fill="none" style="overflow:visible">
            <path
              class="base"
              d="M24 23H214Q241 77 127 77T24 23"
              pathLength="1"
              stroke="var(--border)"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              class="curve"
              d="M24 23H214Q241 77 127 77T24 23"
              pathLength="1"
              stroke="var(--ink)"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <div
            class="unit flowNode"
            style="left:24px;top:23px;animation-delay:calc(var(--d)*0)!important"
          >
            <Icon name="bolt" size={15} />
            Execute
          </div>
          <div
            class="unit flowNode"
            style="left:214px;top:23px;animation-delay:calc(var(--d)*0.085)!important"
          >
            <Icon name="eye" size={15} />
            Check
          </div>
          <div
            class="unit flowNode"
            style="left:127px;top:77px;animation-delay:calc(var(--d)*0.17)!important"
          >
            <Icon name="reset" size={15} />
            Back
          </div>
        </div>
      </div>
    </section>
  )
}
