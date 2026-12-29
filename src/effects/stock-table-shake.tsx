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

  tbody tr:nth-child(2) {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    21%,
    36%,
    51% {
      translate: -7px;
      background: #ffeaeb;
      color: #a11130;
    }
    28%,
    43% {
      translate: 6px;
    }
    60% {
      translate: 0;
    }
  }
  thead th:nth-child(3) {
    background-image: linear-gradient(
      105deg,
      transparent 36%,
      #ffffff78 45%,
      var(--soft) 50%,
      transparent 60%
    );
    background-size: 320% 100%;
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    0%,
    9%,
    100% {
      background-position: 115% 0;
    }
    77% {
      background-position: -15% 0;
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <Table
        caption="Stock alert"
        columns={['Item', 'In stock', 'Level']}
        rows={[
          ['Beans', '246', 'Good'],
          ['Kettle', '03', 'Low'],
          ['Filters', '187', 'Good'],
        ]}
      />
    </section>
  )
}
