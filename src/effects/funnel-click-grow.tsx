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
    transform-origin: left;
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    10%,
    100% {
      scale: 0.03 1;
    }
    61%,
    81% {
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
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <div class="row" style="">
            <Icon name="table" size={19} />
            <b>Sign-ups</b>
          </div>
          <Tag dot tone="primary">
            42%
          </Tag>
        </div>
        <svg viewBox="0 0 246 89" width="246" height="89" fill="none" style="overflow:visible">
          <rect
            x="17"
            y="3"
            width="212"
            height="17"
            rx="3"
            opacity="1"
            fill="var(--ink)"
            class="datum"
            style="animation-delay:calc(var(--d)*0)!important"
          />
          <rect
            x="40"
            y="25"
            width="166"
            height="17"
            rx="3"
            opacity="0.84"
            fill="var(--ink)"
            class="datum"
            style="animation-delay:calc(var(--d)*0.05)!important"
          />
          <rect
            x="63"
            y="47"
            width="120"
            height="17"
            rx="3"
            opacity="0.67999"
            fill="var(--ink)"
            class="datum"
            style="animation-delay:calc(var(--d)*0.1)!important"
          />
          <rect
            x="86"
            y="69"
            width="74"
            height="17"
            rx="3"
            opacity="0.52"
            fill="var(--ink)"
            class="datum"
            style="animation-delay:calc(var(--d)*0.15)!important"
          />
        </svg>
      </div>
    </section>
  )
}
