import { Button } from '@bingox/ui'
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
      transform: translateX(-64px);
      opacity: 0;
    }
    33%,
    74% {
      transform: none;
      opacity: 1;
    }
  }
  .bx-btn {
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
  let undo = false
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel split">
        <b>{undo ? 'Restored' : 'Archived'}</b>
        <Button variant="text" size="sm" onClick={() => (undo = !undo)}>
          {undo ? 'Archive' : 'Undo'}
        </Button>
      </div>
    </section>
  )
}
