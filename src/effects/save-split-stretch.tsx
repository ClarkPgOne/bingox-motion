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
  .row {
    background: var(--paper);
    padding: 8px;
    box-shadow: 0 10px 40px #1a54d62c;
    border-radius: 15px;
  }

  .bx-btn:last-child {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    9%,
    100% {
      transform: scaleX(0.04);
      opacity: 0;
    }
    31% {
      transform: scaleX(1.05);
      opacity: 1;
    }
    39%,
    77% {
      transform: none;
    }
  }
  .bx-btn:first-child {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    20%,
    65% {
      transform: translateY(4px) scale(0.88);
    }
    31%,
    75% {
      transform: scale(1.07);
    }
    43%,
    92% {
      transform: none;
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="row" style="">
        <Button size="sm" variant="primary" icon="check">
          Save changes
        </Button>
        <Button size="sm" variant="default" icon="down">
          More
        </Button>
      </div>
    </section>
  )
}
