import { Icon, Breadcrumb } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .bx-crumbs > span:nth-child(2) {
    animation-delay: calc(0.08 * var(--d)) !important;
  }
  .bx-crumbs > span:nth-child(3) {
    animation-delay: calc(0.16 * var(--d)) !important;
  }
  .bx-crumbs > span:last-child {
    animation-delay: calc(0.24 * var(--d)) !important;
  }

  .bx-crumbs > span {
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
  .tile {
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
        <div class="row" style="">
          <span class="tile">
            <Icon name="folder" size={19} />
          </span>
          <h3>Workspace</h3>
        </div>
        <Breadcrumb
          items={[{ label: 'Team' }, { label: 'Design' }, { label: 'Components' }, { label: 'Icons' }]}
        />
      </div>
    </section>
  )
}
