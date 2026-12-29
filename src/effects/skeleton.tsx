export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  section {
    display: grid;
    grid-template-columns: 14cqw 36cqw;
    gap: 3cqw;
    background: white;
    border-radius: 3cqw;
    padding: 5cqw;
  }
  i {
    display: block;
    background: linear-gradient(105deg, var(--ink) 25%, #edf3ff, var(--ink) 72%);
    background-size: 230% 100%;
    border-radius: 5cqw;
    opacity: 0.35;
    animation: move var(--d) var(--ease) infinite;
  }
  i:first-child {
    grid-row: 1/4;
    border-radius: 50%;
  }
  i:not(:first-child) {
    height: 2.6cqw;
  }
  i:last-child {
    width: 65%;
  }
  @keyframes move {
    from {
      background-position: 110% 0;
    }
    to {
      background-position: -20% 0;
    }
  }
`

export function Scene() {
  return (
    <section>
      <i />
      <i />
      <i />
      <i />
    </section>
  )
}
