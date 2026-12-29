import { Table } from '@bingox/ui'
import { uiBase, prepareUI } from '../motion/ui'
export const css =
  uiBase +
  /* css */ `
  .stage .bx-table td,
  .stage .bx-table th {
    padding-inline: 14px;
  }
  .stage tbody tr:nth-child(2) {
    --n: 1;
  }
  .stage tbody tr:nth-child(3) {
    --n: 2;
  }
  .stage thead {
    color: var(--inktext);
  }
  tbody td:nth-child(2) {
    background: var(--soft);
    color: var(--inktext);
    font-weight: 700;
  }
  tbody tr:nth-child(1) td:nth-child(2) {
    background: linear-gradient(90deg, var(--soft) 84%, transparent 0);
  }
  tbody tr:nth-child(2) td:nth-child(2) {
    background: linear-gradient(90deg, var(--soft) 38%, transparent 0);
  }
  tbody tr:nth-child(3) td:nth-child(2) {
    background: linear-gradient(90deg, var(--soft) 61%, transparent 0);
  }
  .stage .bx-table td {
    animation: arrive var(--d) var(--ease) infinite both;
    animation-delay: calc(var(--n, 0) * var(--d) * 0.036);
  }
  @keyframes arrive {
    0%,
    100% {
      transform: translateX(-20px) skewX(-12deg);
      opacity: 0;
    }
    23% {
      transform: translateX(3px) skewX(1deg);
      opacity: 1;
    }
    32%,
    82% {
      opacity: 1;
      transform: none;
      translate: 0;
      scale: 1;
      filter: none;
      clip-path: none;
    }
  }
  .stage tbody tr:nth-child(2) td:nth-child(2) {
    animation: selectItem var(--d) var(--ease) infinite both;
  }
  @keyframes selectItem {
    42%,
    66% {
      transform: translateY(-3px);
      filter: drop-shadow(0 3px 6px var(--soft));
    }
  }
`
export function Scene() {
  return (
    <section class="stage night" data-bx-theme="dark" ref={prepareUI}>
      <Table
        caption="Data"
        columns={['Region', 'Stock', 'Plan']}
        rows={[
          ['West', '84', '100'],
          ['East', '38', '70'],
          ['South', '61', '95'],
        ]}
      />
    </section>
  )
}
