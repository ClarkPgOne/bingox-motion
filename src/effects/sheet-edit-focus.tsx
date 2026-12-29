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

  tbody tr:nth-child(2) td:nth-child(2) {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    24%,
    71% {
      border-color: var(--ink);
      box-shadow:
        0 0 0 4px color-mix(in srgb, var(--ink) 19%, transparent),
        0 6px 17px color-mix(in srgb, var(--ink) 20%, transparent);
    }
  }
  thead th:nth-child(2) {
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
        caption="Edit cell"
        columns={['Project', 'Budget', 'Owner']}
        rows={[
          ['Prototype', '5100', 'Lin'],
          ['Research', '2080', 'May'],
          ['Review', '3500', 'Yan'],
        ]}
      />
    </section>
  )
}
