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
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    22%,
    72% {
      transform: translateY(-5px) scale(1.055);
      box-shadow: 0 10px 19px #18154328;
      z-index: 3;
    }
  }
  .bx-btn svg {
    transform-origin: top center;
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    20%,
    61% {
      rotate: 17deg;
    }
    40%,
    81% {
      rotate: -16deg;
    }
  }
`
export function Scene() {
  let on = false
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="pad">
        <Button icon="bell" onClick={() => (on = !on)}>
          {on ? 'Subscribed' : 'Subscribe'}
        </Button>
      </div>
    </section>
  )
}
