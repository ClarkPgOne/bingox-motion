import { Tag, Pagination } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .bx-pages {
    justify-content: center;
  }

  .bx-pages [aria-current] {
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
  .bx-tag {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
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
`
export function Scene() {
  let page = 3
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <div class="panel column">
        <div class="split">
          <strong>12 per page</strong>
          <Tag>Page {page}</Tag>
        </div>
        <Pagination pages={12} bind:value={page} />
      </div>
    </section>
  )
}
