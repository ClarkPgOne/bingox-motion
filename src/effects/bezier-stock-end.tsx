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
    7%,
    100% {
      stroke-dashoffset: -1;
    }
    50%,
    80% {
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
            <b>Subscribers</b>
          </div>
          <Tag dot tone="primary">
            18.2K
          </Tag>
        </div>
        <svg viewBox="0 0 246 89" width="246" height="89" fill="none" style="overflow:visible">
          <path stroke="var(--border)" d="M0 8h246" />
          <path stroke="var(--border)" d="M0 32h246" />
          <path stroke="var(--border)" d="M0 56h246" />
          <path stroke="var(--border)" d="M0 80h246" />
          <path
            class="curve"
            d="M3 78C35 78 37 1 79 36S141 79 165 35Q190 1 211 23T244 8"
            pathLength="1"
            stroke="var(--ink)"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <circle
            class="point"
            cx="3"
            cy="78"
            r="4"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.000)!important"
          />
          <circle
            class="point"
            cx="79"
            cy="36"
            r="4"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.023)!important"
          />
          <circle
            class="point"
            cx="165"
            cy="35"
            r="4"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.046)!important"
          />
          <circle
            class="point"
            cx="211"
            cy="23"
            r="4"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.069)!important"
          />
          <circle
            class="point"
            cx="244"
            cy="8"
            r="4"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.092)!important"
          />
        </svg>
      </div>
    </section>
  )
}
