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

  tbody td:not(:first-child) {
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
  thead th:nth-child(1) {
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
      <Table
        caption="Pin column"
        columns={['Area', 'Plan', 'Paid']}
        rows={[
          ['R&D', '450k', '390k'],
          ['Ops', '180k', '120k'],
          ['Media', '220k', '190k'],
        ]}
      />
    </section>
  )
}
