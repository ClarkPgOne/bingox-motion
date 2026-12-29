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
  tbody tr:nth-child(2),
  tbody tr:nth-child(2) td {
    animation-delay: calc(0.08 * var(--d)) !important;
  }
  tbody tr:last-child,
  tbody tr:last-child td {
    animation-delay: calc(0.16 * var(--d)) !important;
  }

  tbody tr {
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
  thead th:nth-child(1) {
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
        caption="Row selection"
        columns={['Batch', 'Count', 'Range']}
        rows={[
          ['Spring', '132', 'All'],
          ['Summer', '298', 'Some'],
          ['Fall', '178', 'All'],
        ]}
      />
    </section>
  )
}
