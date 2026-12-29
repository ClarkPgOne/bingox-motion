import { Dropdown, Tag } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .panel {
    margin-top: -74px;
  }
  .bx-dropdown-panel {
    min-width: 109px;
    padding: 3px;
  }
  .bx-dropdown-panel button {
    padding: 4px;
  }

  .bx-dropdown > .bx-btn {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    24%,
    71% {
      border-color: var(--ink);
      box-shadow:
        0 0 0 4px color-mix(in srgb, var(--ink) 19%, transparent),
        0 6px 17px color-mix(in srgb, var(--ink) 20%, transparent);
    }
  }
  .bx-tag {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    9%,
    100% {
      transform: scale(1.85) rotate(-19deg);
      opacity: 0;
    }
    25% {
      transform: scale(0.9);
    }
    31%,
    78% {
      transform: scale(1) rotate(-4deg);
      opacity: 1;
    }
  }
`
export function Scene() {
  let action = 'None'
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <Dropdown label="Actions" items={['Copy', 'Move', 'Rename']} onSelect={(v) => (action = v)} />
          <Tag>{action}</Tag>
        </div>
      </div>
    </section>
  )
}
