export const css = /* css */ `
  .view {
    background: #dfebff;
    color: var(--ink);
  }
  section {
    position: relative;
    width: 71cqw;
    height: 45cqw;
    border-radius: 3cqw;
    background: white;
    overflow: hidden;
    box-shadow: 0 2cqw 6cqw #1b28451a;
    color: #1c2640;
  }
  b,
  i,
  em {
    display: block;
    font-style: normal;
  }
  i {
    background: var(--ink);
  }
  b {
    font-size: 5cqw;
  }
  article {
    height: 110cqw;
    position: absolute;
    inset: 0 6cqw;
    background: repeating-linear-gradient(transparent 0 5cqw, #dde6f1 5cqw 8cqw);
    animation: paper var(--d) linear infinite;
  }
  b {
    position: absolute;
    bottom: 4cqw;
    right: 4cqw;
    width: 63cqw;
    background: var(--ink);
    color: white;
    padding: 0 3cqw;
    overflow: hidden;
    white-space: nowrap;
    height: 12cqw;
    border-radius: 14cqw;
    display: flex;
    gap: 4cqw;
    align-items: center;
    animation: dock var(--d) linear infinite;
  }
  i {
    font-size: 6cqw;
  }
  em {
    font-size: 4cqw;
    animation: hide var(--d) linear infinite;
  }
  @keyframes paper {
    to {
      translate: 0 -54cqw;
    }
  }
  @keyframes dock {
    0%,
    10% {
      width: 63cqw;
    }
    64%,
    100% {
      width: 12cqw;
    }
  }
  @keyframes hide {
    35%,
    100% {
      opacity: 0;
    }
  }
`

export function Scene() {
  return (
    <section>
      <article />
      <b>
        <i>＋</i>
        <em>New project</em>
      </b>
    </section>
  )
}
