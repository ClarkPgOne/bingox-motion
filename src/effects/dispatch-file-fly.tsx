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
  .bx-btn {
    background: linear-gradient(115deg, var(--ink), #364ceb);
    border: none;
  }

  .bx-btn svg {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    10%,
    100% {
      transform: translate(-60px, 32px) rotate(-24deg) scale(0.54);
      opacity: 0;
    }
    25% {
      transform: translate(-23px, -20px) rotate(12deg);
      opacity: 1;
    }
    42%,
    73% {
      transform: none;
      opacity: 1;
    }
  }
  .bx-btn {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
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
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="pad">
        <Button size="sm" variant="primary" icon="arrow">
          Send file
        </Button>
      </div>
    </section>
  )
}
