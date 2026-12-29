import { Tabs, Icon } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .bx-menu {
    display: flex;
    gap: 4px;
  }
  .bx-menu button {
    flex: 1;
    justify-content: center;
    padding: 7px;
  }
  .row {
    padding: 8px;
    background: var(--bx-low);
    border-radius: 10px;
  }

  button[aria-selected='true'] {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    29%,
    61% {
      box-shadow: 0 0 0 0 color-mix(in srgb, var(--ink) 58%, transparent);
    }
    28%,
    60%,
    91% {
      box-shadow: 0 0 0 15px transparent;
    }
  }
  .row {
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
  let section = 'Home'
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <div class="panel column">
        <Tabs items={['Home', 'Explore', 'Me']} label="Tabs" bind:value={section} />
        <div class="row" style="">
          <span class="tile">
            <Icon name="home" size={19} />
          </span>
          <strong>{section}</strong>
          <small> / 3 tabs</small>
        </div>
      </div>
    </section>
  )
}
