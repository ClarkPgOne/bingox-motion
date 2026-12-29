import { Table } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .bx-table :is(td, th):last-child {
    text-align: right;
  }
  .stage .bx-table td {
    position: relative;
    height: 36px;
  }
  .stage .bx-table th {
    color: var(--dim);
  }

  tbody tr:first-child {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    32%,
    69% {
      translate: 0 36px;
      z-index: 3;
      background: var(--soft);
    }
  }
  tbody tr:nth-child(2) {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    32%,
    69% {
      translate: 0 -36px;
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <Table
        caption="Sort rows"
        columns={['Name', 'Team', 'Score']}
        rows={[
          ['Nan', 'Product', '91'],
          ['Sue', 'Web', '98'],
          ['Summer', 'QA', '82'],
        ]}
      />
    </section>
  )
}
