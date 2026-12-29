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
  tbody tr:last-child {
    font-weight: bold;
    background: var(--soft);
  }

  tbody tr:last-child {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    22%,
    72% {
      transform: translateY(-5px) scale(1.055);
      box-shadow: 0 10px 19px #18154328;
      z-index: 3;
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
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <Table
        caption="Summary"
        columns={['Source', 'Visits', 'Paid']}
        rows={[
          ['Internal', '810', '111'],
          ['Direct', '345', '36'],
          ['Total', '1155', '147'],
        ]}
      />
    </section>
  )
}
