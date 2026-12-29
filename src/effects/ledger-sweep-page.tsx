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
  tbody tr:nth-child(2) {
    background: var(--soft);
    color: var(--inktext);
    font-weight: 700;
  }
  .stage .bx-table tr {
    animation: arrive var(--d) var(--ease) infinite both;
    animation-delay: calc(var(--n, 0) * var(--d) * 0.036);
  }
  @keyframes arrive {
    0%,
    100% {
      transform: perspective(600px) rotateY(84deg);
      opacity: 0;
      transform-origin: left;
    }
    23% {
      transform: perspective(600px) rotateY(-6deg);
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
  .stage tbody tr:nth-child(1) td:nth-child(2) {
    animation: selectItem var(--d) var(--ease) infinite both;
  }
  @keyframes selectItem {
    40%,
    66% {
      scale: 1.035;
      filter: brightness(1.1) saturate(1.6);
    }
  }
`
export function Scene() {
  return (
    <section class="stage" data-bx-theme="light" ref={prepareUI}>
      <Table
        caption="Data"
        columns={['Item', 'April', 'May']}
        rows={[
          ['Studio', '920', '980'],
          ['Tools', '120', '82'],
          ['Travel', '370', '299'],
        ]}
      />
    </section>
  )
}
