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
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    9%,
    100% {
      transform: scale(0.68);
      opacity: 0.08;
      filter: blur(6px);
    }
    34%,
    74% {
      opacity: 1;
      transform: scale(1);
      filter: blur(0);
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
            <b>User clusters</b>
          </div>
          <Tag dot tone="primary">
            Spread
          </Tag>
        </div>
        <svg viewBox="0 0 246 89" width="246" height="89" fill="none" style="overflow:visible">
          <path stroke="var(--border)" d="M0 8h246" />
          <path stroke="var(--border)" d="M0 32h246" />
          <path stroke="var(--border)" d="M0 56h246" />
          <path stroke="var(--border)" d="M0 80h246" />
          <circle
            class="datum"
            cx="10"
            cy="9"
            r="3"
            opacity=".7"
            fill="#61b5ff"
            style="animation-delay:calc(var(--d)*0)!important"
          />
          <circle
            class="datum"
            cx="47"
            cy="22"
            r="4"
            opacity=".7"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.05)!important"
          />
          <circle
            class="datum"
            cx="84"
            cy="61"
            r="5"
            opacity=".7"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.1)!important"
          />
          <circle
            class="datum"
            cx="121"
            cy="59"
            r="6"
            opacity=".7"
            fill="#61b5ff"
            style="animation-delay:calc(var(--d)*0.15)!important"
          />
          <circle
            class="datum"
            cx="158"
            cy="16"
            r="7"
            opacity=".7"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.2)!important"
          />
          <circle
            class="datum"
            cx="195"
            cy="66"
            r="8"
            opacity=".7"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.25)!important"
          />
          <circle
            class="datum"
            cx="232"
            cy="75"
            r="9"
            opacity=".7"
            fill="#61b5ff"
            style="animation-delay:calc(var(--d)*0.3)!important"
          />
          <circle
            class="datum"
            cx="40"
            cy="43"
            r="10"
            opacity=".7"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0)!important"
          />
          <circle
            class="datum"
            cx="77"
            cy="37"
            r="11"
            opacity=".7"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.05)!important"
          />
          <circle
            class="datum"
            cx="114"
            cy="57"
            r="3"
            opacity=".7"
            fill="#61b5ff"
            style="animation-delay:calc(var(--d)*0.1)!important"
          />
          <circle
            class="datum"
            cx="151"
            cy="36"
            r="4"
            opacity=".7"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.15)!important"
          />
          <circle
            class="datum"
            cx="188"
            cy="41"
            r="5"
            opacity=".7"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.2)!important"
          />
          <circle
            class="datum"
            cx="225"
            cy="72"
            r="6"
            opacity=".7"
            fill="#61b5ff"
            style="animation-delay:calc(var(--d)*0.25)!important"
          />
          <circle
            class="datum"
            cx="33"
            cy="62"
            r="7"
            opacity=".7"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.3)!important"
          />
          <circle
            class="datum"
            cx="70"
            cy="11"
            r="8"
            opacity=".7"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0)!important"
          />
          <circle
            class="datum"
            cx="107"
            cy="53"
            r="9"
            opacity=".7"
            fill="#61b5ff"
            style="animation-delay:calc(var(--d)*0.05)!important"
          />
          <circle
            class="datum"
            cx="144"
            cy="54"
            r="10"
            opacity=".7"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.1)!important"
          />
          <circle
            class="datum"
            cx="181"
            cy="14"
            r="11"
            opacity=".7"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.15)!important"
          />
          <circle
            class="datum"
            cx="218"
            cy="67"
            r="3"
            opacity=".7"
            fill="#61b5ff"
            style="animation-delay:calc(var(--d)*0.2)!important"
          />
          <circle
            class="datum"
            cx="26"
            cy="12"
            r="4"
            opacity=".7"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.25)!important"
          />
          <circle
            class="datum"
            cx="63"
            cy="50"
            r="5"
            opacity=".7"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.3)!important"
          />
          <circle
            class="datum"
            cx="100"
            cy="47"
            r="6"
            opacity=".7"
            fill="#61b5ff"
            style="animation-delay:calc(var(--d)*0)!important"
          />
          <circle
            class="datum"
            cx="137"
            cy="70"
            r="7"
            opacity=".7"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.05)!important"
          />
          <circle
            class="datum"
            cx="174"
            cy="52"
            r="8"
            opacity=".7"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.1)!important"
          />
          <circle
            class="datum"
            cx="211"
            cy="60"
            r="9"
            opacity=".7"
            fill="#61b5ff"
            style="animation-delay:calc(var(--d)*0.15)!important"
          />
          <circle
            class="datum"
            cx="19"
            cy="27"
            r="10"
            opacity=".7"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.2)!important"
          />
          <circle
            class="datum"
            cx="56"
            cy="20"
            r="11"
            opacity=".7"
            fill="var(--ink)"
            style="animation-delay:calc(var(--d)*0.25)!important"
          />
          <circle
            class="datum"
            cx="93"
            cy="39"
            r="3"
            opacity=".7"
            fill="#61b5ff"
            style="animation-delay:calc(var(--d)*0.3)!important"
          />
        </svg>
      </div>
    </section>
  )
}
