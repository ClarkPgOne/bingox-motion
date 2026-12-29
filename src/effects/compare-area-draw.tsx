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
    stroke-dasharray: 0.22 0.06;
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    100% {
      stroke-dashoffset: 1;
    }
    50% {
      stroke-dashoffset: -1;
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
            <b>Channels</b>
          </div>
          <Tag dot tone="primary">
            Live
          </Tag>
        </div>
        <svg viewBox="0 0 246 89" width="246" height="89" fill="none" style="overflow:visible">
          <path stroke="var(--border)" d="M0 8h246" />
          <path stroke="var(--border)" d="M0 32h246" />
          <path stroke="var(--border)" d="M0 56h246" />
          <path stroke="var(--border)" d="M0 80h246" />
          <path
            class="other"
            d="M3 65 L45 27 91 48 131 14 200 68 243 18"
            pathLength="1"
            stroke="#3898df"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            class="curve"
            d="M2 16L48 62 92 37 144 58 181 25 243 42"
            pathLength="1"
            stroke="var(--ink)"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <circle
            class="point"
            cx="2"
            cy="16"
            r="4"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.000)!important"
          />
          <circle
            class="point"
            cx="48"
            cy="62"
            r="4"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.023)!important"
          />
          <circle
            class="point"
            cx="144"
            cy="58"
            r="4"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.046)!important"
          />
          <circle
            class="point"
            cx="181"
            cy="25"
            r="4"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.069)!important"
          />
          <circle
            class="point"
            cx="243"
            cy="42"
            r="4"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.092)!important"
          />
        </svg>
      </div>
    </section>
  )
}
