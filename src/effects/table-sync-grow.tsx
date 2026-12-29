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

  tbody td:last-child {
    transform-origin: left;
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    10%,
    100% {
      scale: 0.03 1;
    }
    61%,
    81% {
      scale: 1 1;
    }
  }
  th:last-child {
    animation: track2 var(--d) var(--ease) infinite both;
  }
  @keyframes track2 {
    29%,
    49% {
      background: var(--ink);
      color: white;
      box-shadow: 0 3px 18px color-mix(in srgb, var(--ink) 42%, transparent);
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <Table
        caption="Sync tasks"
        columns={['Files', 'Size', 'Sync']}
        rows={[
          ['Home', '12MB', '96%'],
          ['Art', '8MB', '83%'],
          ['Icons', '1MB', '42%'],
        ]}
      />
    </section>
  )
}
