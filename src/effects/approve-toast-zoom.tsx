import { Icon, Button } from '@bingox/ui'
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

  .panel {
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
  .tile {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    100% {
      transform: perspective(370px) rotateY(0);
    }
    18% { transform:perspective(370px) rotateY(90deg); } 34%,
    86% {
      transform: perspective(370px) rotateY(360deg);
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <div class="row" style="">
          <span class="tile">
            <Icon name="success" size={19} />
          </span>
          <b>Request approved</b>
          <Button size="sm" variant="primary" icon="arrow">
            View
          </Button>
        </div>
      </div>
    </section>
  )
}
