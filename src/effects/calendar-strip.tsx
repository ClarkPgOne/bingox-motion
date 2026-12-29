export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  article {
    position: relative;
    overflow: hidden;
    width: 76cqw;
    height: 43cqw;
    border-radius: 3cqw;
    background: #fff;
    box-shadow: 0 2cqw 4cqw #17358914;
    color: #1c2539;
  }
  i,
  b,
  em,
  span {
    position: absolute;
    font-style: normal;
  }
  b {
    top: 3cqw;
    left: 6cqw;
    color: var(--ink);
    font-size: 4cqw;
  }
  section {
    display: grid;
    position: absolute;
    left: 5cqw;
    right: 5cqw;
    top: 11cqw;
    grid-template-columns: repeat(7, 1fr);
    animation: month var(--d) linear infinite;
  }
  em {
    position: relative;
    text-align: center;
    font: 600 3.4cqw/7cqw Arial;
  }
  em:nth-child(17) {
    background: var(--ink);
    border-radius: 4cqw;
    color: #fff;
  }
  @keyframes month {
    from {
      clip-path: inset(0);
    }
    to {
      translate: 0 -9cqw;
      clip-path: inset(14cqw 0 7cqw);
    }
  }
`

export function Scene() {
  return (
    <article>
      <b>DEC</b>
      <section>
        {Array.from({ length: 28 }, (_, i) => (
          <em>{i + 1}</em>
        ))}
      </section>
    </article>
  )
}
