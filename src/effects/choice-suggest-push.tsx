import { Tabs } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .suggest {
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
  [aria-selected='true'] {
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
  let mode = 'Improve'
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <b>Explore more</b>
        <Tabs items={['Improve', 'Explain', 'Example']} bind:value={mode} />
        <div class="suggest unit">
          {mode === 'Improve'
            ? 'How can I render faster?'
            : mode === 'Explain'
              ? 'Explain this function.'
              : 'Show a working example.'}
        </div>
      </div>
    </section>
  )
}
