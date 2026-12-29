import { Badge, Avatar, Button } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .stage .bx-msg {
    padding: 11px 17px;
    border-radius: 12px;
  }
  .stage .bx-loading {
    justify-content: center;
  }
  .bx-msg svg {
    flex: none;
  }

  .row {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    9%,
    100% {
      opacity: 0;
      transform: translateX(70px);
    }
    32%,
    79% {
      opacity: 1;
      transform: none;
    }
  }
  .bx-badge sup {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    18% {
      rotate: 0;
    }
    68%,
    100% {
      rotate: 360deg;
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="row" style="">
        <Badge count={1}>
          <Avatar name="Zoe" tone="primary" size={42} />
        </Badge>
        <div class="column">
          <b>Zoe followed you</b>
          <Button size="sm" variant="primary" icon="user">
            Profile
          </Button>
        </div>
      </div>
    </section>
  )
}
