import { Button, Icon } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .tip {
    position: absolute;
    top: 37px;
    display: flex;
    align-items: center;
    gap: 5px;
    background: #f4f7ff;
    color: #21304a;
    border-radius: 9px;
    padding: 9px 15px;
  }
  .command {
    margin-top: 39px;
  }

  .tip {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    8%,
    100% {
      transform: translateY(-40px) scale(0.94);
      opacity: 0;
    }
    29% {
      transform: translateY(5px);
    }
    36%,
    77% {
      transform: none;
      opacity: 1;
    }
  }
  .command {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    27%,
    70% {
      filter: drop-shadow(0 0 9px var(--ink)) brightness(1.18);
      scale: 1.07;
    }
    52% {
      filter: none;
      scale: 1;
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="command">
        <Button size="sm" variant="primary" icon="code">
          Commands
        </Button>
      </div>
      <div class="tip">
        <Icon name="bolt" size={19} /> Shortcut   ⌘ K
      </div>
    </section>
  )
}
