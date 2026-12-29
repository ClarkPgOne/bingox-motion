import { Menu, Icon } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .bx-menu {
    width: 127px;
    animation: rail var(--d) var(--ease) infinite both;
  }
  .bx-menu button {
    padding: 4px 9px;
  }
  .row {
    justify-content: space-evenly;
  }
  @keyframes rail {
    0%,
    100% {
      width: 62px;
    }
    45%,
    72% {
      width: 139px;
    }
  }

  .row > .column {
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
  .bx-menu button[aria-current] {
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
  let page = 'Project'
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="panel column">
        <div class="row">
          <Menu items={['Project', 'Saved', 'Shared']} bind:value={page} />
          <div class="column">
            <div class="disc">
              <Icon name="box" size={20} />
            </div>
            <strong>{page}</strong>
          </div>
        </div>
      </div>
    </section>
  )
}
