import { Icon, Menu } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .stage .panel {
    width: 173px;
    padding: 10px;
  }
  .bx-menu button {
    padding: 4px 10px;
  }
  .bx-menu button:last-child {
    color: var(--bx-danger);
  }

  .panel {
    transform-origin: top;
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    9%,
    100% {
      transform: perspective(370px) rotateX(-95deg);
      opacity: 0.1;
    }
    34%,
    76% {
      transform: perspective(370px) rotateX(0);
      opacity: 1;
    }
  }
  .disc {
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
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="row" style="">
        <div class="disc">
          <Icon name="folder" size={20} />
        </div>
        <div class="panel">
          <Menu items={['Copy file', 'Move to…', 'Rename', 'Move to trash']} />
        </div>
      </div>
    </section>
  )
}
