import { Button } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .pad {
    position: relative;
  }
  .pad .bx-btn {
    padding: 12px 25px;
    height: 48px;
    font-size: 16px;
    border-radius: 15px;
    box-shadow: 0 10px 29px color-mix(in srgb, var(--ink) 30%, transparent);
  }
  i {
    position: absolute;
    font: normal 20px Arial;
    color: #d4b9ff;
  }

  .bx-btn {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    29%,
    61% {
      box-shadow: 0 0 0 0 color-mix(in srgb, var(--ink) 58%, transparent);
    }
    28%,
    60%,
    91% {
      box-shadow: 0 0 0 15px transparent;
    }
  }
  i {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    17%,
    62% {
      translate: 0 -6px;
      scale: 1.08;
    }
    36%,
    79% {
      translate: 0 0;
      scale: 0.9;
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="pad">
        <Button size="sm" variant="primary" icon="bolt">
          Generate
        </Button>
      </div>
      <i style="transform:rotate(0deg) translateX(111px);animation-delay:calc(var(--d) * 0)!important">
        ✦
      </i>
      <i style="transform:rotate(45deg) translateX(91px);animation-delay:calc(var(--d) * 0.04)!important">
        ✦
      </i>
      <i style="transform:rotate(90deg) translateX(66px);animation-delay:calc(var(--d) * 0.08)!important">
        ✦
      </i>
      <i style="transform:rotate(135deg) translateX(91px);animation-delay:calc(var(--d) * 0.12)!important">
        ✦
      </i>
      <i style="transform:rotate(180deg) translateX(111px);animation-delay:calc(var(--d) * 0.16)!important">
        ✦
      </i>
      <i style="transform:rotate(225deg) translateX(91px);animation-delay:calc(var(--d) * 0.2)!important">
        ✦
      </i>
      <i style="transform:rotate(270deg) translateX(66px);animation-delay:calc(var(--d) * 0.24)!important">
        ✦
      </i>
      <i style="transform:rotate(315deg) translateX(91px);animation-delay:calc(var(--d) * 0.28)!important">
        ✦
      </i>
    </section>
  )
}
