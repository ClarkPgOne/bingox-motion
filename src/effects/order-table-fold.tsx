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
    transform-origin: top;
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    9%,
    100% {
      transform: perspective(370px) rotateX(-95deg);
      opacity: 0.1;
    }
    34%,
    76% {
      transform: perspective(370px) rotateX(0);
      opacity: 1;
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
        caption="New order"
        columns={['Order', 'Store', 'Total']}
        rows={[
          ['BK039', 'East', '¥398'],
          ['BK038', 'South', '¥176'],
          ['BK037', 'West', '¥210'],
        ]}
      />
    </section>
  )
}
