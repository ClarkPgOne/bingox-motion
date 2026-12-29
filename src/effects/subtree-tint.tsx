import { Tree } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .bx-tree button {
    padding: 3px 6px;
  }
  .bx-tree .bx-tree li:nth-child(2) {
    animation-delay: calc(0.09 * var(--d)) !important;
  }
  .bx-tree .bx-tree li:last-child {
    animation-delay: calc(0.18 * var(--d)) !important;
  }

  .bx-tree .bx-tree li {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    25%,
    72% {
      background: var(--soft);
      color: var(--inktext);
      box-shadow: inset 4px 0 0 var(--ink);
    }
  }
  .bx-tree > li > button svg {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    28%,
    64% {
      rotate: 90deg;
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <Tree
          expanded
          nodes={[
            {
              label: 'Studio',
              children: [{ label: 'Wireframe' }, { label: 'Brand book' }, { label: 'Artwork' }],
            },
          ]}
        />
      </div>
    </section>
  )
}
