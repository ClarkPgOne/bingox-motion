import { Button } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .tools {
    justify-self: center;
  }
  .panel p {
    text-align: center;
    padding: 5px;
  }
  .panel strong {
    background: var(--soft);
    color: var(--ink);
    padding: 4px;
  }

  .tools {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    9%,
    100% {
      transform: translateY(26px);
      opacity: 0;
    }
    29% {
      transform: translateY(-4px);
    }
    37%,
    79% {
      transform: none;
      opacity: 1;
    }
  }
  .panel strong {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    25%,
    72% {
      background: var(--soft);
      color: var(--inktext);
      box-shadow: inset 4px 0 0 var(--ink);
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <div class="tools">
          <div class="row" style="">
            <Button size="sm" variant="text">
              B
            </Button>
            <Button size="sm" variant="text">
              I
            </Button>
            <Button size="sm" variant="primary" icon="edit">
              Title
            </Button>
          </div>
        </div>
        <p>
          Select <strong>text</strong> to see tools.
        </p>
      </div>
    </section>
  )
}
