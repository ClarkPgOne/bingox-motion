import { Icon, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .stage :is(.datum, .point) {
    transform-box: fill-box;
    transform-origin: center;
  }
  .stage .other {
    animation: run var(--d) ease infinite;
    stroke-dasharray: 1;
  }
  @keyframes run {
    0%,
    100% {
      stroke-dashoffset: 1;
    }
    49%,
    83% {
      stroke-dashoffset: 0;
    }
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
  .point {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    10%,
    97%,
    100% {
      transform: scale(0.15);
      opacity: 0;
    }
    31% {
      transform: scale(1.16);
      opacity: 1;
    }
    40%,
    76% {
      transform: scale(1);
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
            <Icon name="table" size={19} />
            <b>Quarterly goal</b>
          </div>
          <Tag dot tone="primary">
            82%
          </Tag>
        </div>
        <svg viewBox="0 0 246 89" width="246" height="89" fill="none" style="overflow:visible">
          <circle cx="122" cy="45" r="38" stroke="var(--soft)" stroke-width="10" />
          <text
            x="122"
            y="51"
            font-size="19"
            font-weight="700"
            text-anchor="middle"
            fill="var(--inktext)"
          >
            82%
          </text>
          <path
            class="curve"
            d="M122 7A38 38 0 1 1 87 57"
            pathLength="1"
            stroke="var(--ink)"
            stroke-width="10"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <circle
            class="point"
            cx="122"
            cy="7"
            r="4"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.000)!important"
          />
          <circle
            class="point"
            cx="87"
            cy="57"
            r="4"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.023)!important"
          />
        </svg>
      </div>
    </section>
  )
}
