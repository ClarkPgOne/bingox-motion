import { Card, Avatar, Button } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .bx-card .row {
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
      <Card>
        <div class="split">
          <div class="row" style="">
            <Avatar name="Sam" tone="primary" size={48} />
            <div>
              <h3>Sam Chen</h3>
              <small>Designer</small>
            </div>
          </div>
          <Button size="sm" variant="primary" icon="plus">
            Follow
          </Button>
        </div>
      </Card>
    </section>
  )
}
