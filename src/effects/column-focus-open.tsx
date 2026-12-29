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

  tbody td:nth-child(2) {
    animation: track1 var(--d) var(--ease) infinite both;
  }
  @keyframes track1 {
    0%,
    12%,
    100% {
      clip-path: inset(0 -5px 100% -5px round 7px);
    }
    44%,
    76% {
      clip-path: inset(-5px round 7px);
    }
  }
  thead th:nth-child(2) {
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
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <Table
        caption="Column focus"
        columns={['Site', 'Latency', 'Load']}
        rows={[
          ['Shanghai', '32ms', '42%'],
          ['Hangzhou', '18ms', '24%'],
          ['Beijing', '41ms', '38%'],
        ]}
      />
    </section>
  )
}
