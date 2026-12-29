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

  .datum {
    transform-origin: bottom;
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    8%,
    100% {
      scale: 1 0.08;
    }
    53%,
    75% {
      scale: 1 1;
    }
  }
  .bx-tag {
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
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <div class="row" style="">
            <Icon name="table" size={19} />
            <b>Sales today</b>
          </div>
          <Tag dot tone="primary">
            ¥ 2.4K
          </Tag>
        </div>
        <svg viewBox="0 0 246 89" width="246" height="89" fill="none" style="overflow:visible">
          <path stroke="var(--border)" d="M0 8h246" />
          <path stroke="var(--border)" d="M0 32h246" />
          <path stroke="var(--border)" d="M0 56h246" />
          <path stroke="var(--border)" d="M0 80h246" />
          <rect
            class="datum"
            x="2"
            y="44"
            width="11"
            height="39"
            fill="#8be7da"
            rx="3"
            style="animation-delay:calc(var(--d)*0)!important"
          />
          <rect
            class="datum"
            x="19.6"
            y="21"
            width="11"
            height="62"
            fill="var(--ink)"
            rx="3"
            style="animation-delay:calc(var(--d)*0.012)!important"
          />
          <rect
            class="datum"
            x="37.2"
            y="55"
            width="11"
            height="28"
            fill="var(--ink)"
            rx="3"
            style="animation-delay:calc(var(--d)*0.024)!important"
          />
          <rect
            class="datum"
            x="54.8"
            y="36"
            width="11"
            height="47"
            fill="#8be7da"
            rx="3"
            style="animation-delay:calc(var(--d)*0.036)!important"
          />
          <rect
            class="datum"
            x="72.4"
            y="31"
            width="11"
            height="52"
            fill="var(--ink)"
            rx="3"
            style="animation-delay:calc(var(--d)*0.048)!important"
          />
          <rect
            class="datum"
            x="90"
            y="3"
            width="11"
            height="80"
            fill="var(--ink)"
            rx="3"
            style="animation-delay:calc(var(--d)*0.06)!important"
          />
          <rect
            class="datum"
            x="107.6"
            y="42"
            width="11"
            height="41"
            fill="#8be7da"
            rx="3"
            style="animation-delay:calc(var(--d)*0.072)!important"
          />
          <rect
            class="datum"
            x="125.2"
            y="49"
            width="11"
            height="34"
            fill="var(--ink)"
            rx="3"
            style="animation-delay:calc(var(--d)*0.084)!important"
          />
          <rect
            class="datum"
            x="142.8"
            y="26"
            width="11"
            height="57"
            fill="var(--ink)"
            rx="3"
            style="animation-delay:calc(var(--d)*0.096)!important"
          />
          <rect
            class="datum"
            x="160.4"
            y="60"
            width="11"
            height="23"
            fill="#8be7da"
            rx="3"
            style="animation-delay:calc(var(--d)*0.108)!important"
          />
          <rect
            class="datum"
            x="178"
            y="41"
            width="11"
            height="42"
            fill="var(--ink)"
            rx="3"
            style="animation-delay:calc(var(--d)*0.12)!important"
          />
          <rect
            class="datum"
            x="195.6"
            y="36"
            width="11"
            height="47"
            fill="var(--ink)"
            rx="3"
            style="animation-delay:calc(var(--d)*0.132)!important"
          />
          <rect
            class="datum"
            x="213.2"
            y="8"
            width="11"
            height="75"
            fill="#8be7da"
            rx="3"
            style="animation-delay:calc(var(--d)*0.144)!important"
          />
          <rect
            class="datum"
            x="230.8"
            y="47"
            width="11"
            height="36"
            fill="var(--ink)"
            rx="3"
            style="animation-delay:calc(var(--d)*0.156)!important"
          />
        </svg>
      </div>
    </section>
  )
}
