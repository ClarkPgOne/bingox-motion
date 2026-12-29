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
            <b>Storage</b>
          </div>
          <Tag dot tone="primary">
            64 GB
          </Tag>
        </div>
        <svg viewBox="0 0 246 89" width="246" height="89" fill="none" style="overflow:visible">
          <path stroke="var(--border)" d="M0 8h246" />
          <path stroke="var(--border)" d="M0 32h246" />
          <path stroke="var(--border)" d="M0 56h246" />
          <path stroke="var(--border)" d="M0 80h246" />
          <path
            class="curve"
            d="M1 78H42V60H89V48H147V20H193V29H243V8"
            pathLength="1"
            stroke="var(--ink)"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <circle
            class="point"
            cx="42"
            cy="60"
            r="4"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.000)!important"
          />
          <circle
            class="point"
            cx="89"
            cy="48"
            r="4"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.023)!important"
          />
          <circle
            class="point"
            cx="147"
            cy="20"
            r="4"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.046)!important"
          />
          <circle
            class="point"
            cx="193"
            cy="29"
            r="4"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.069)!important"
          />
          <circle
            class="point"
            cx="243"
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
