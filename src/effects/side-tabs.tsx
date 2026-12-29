export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  article {
    width: 72cqw;
    height: 42cqw;
    border-radius: 3cqw;
    background: white;
    position: relative;
    overflow: hidden;
    color: #222537;
    box-shadow: 0 1.8cqw 4cqw #24385912;
  }
  i,
  b,
  em {
    position: absolute;
    font-style: normal;
  }
  i {
    background: var(--ink);
  }
  section {
    position: absolute;
    top: 3cqw;
    left: 9cqw;
    font-size: 4.3cqw;
    font-weight: 620;
    line-height: 12cqw;
  }
  i {
    left: 4cqw;
    top: 4cqw;
    width: 23cqw;
    height: 10cqw;
    border-radius: 2cqw;
    opacity: 0.21;
    animation: step var(--d) linear infinite;
  }
  b {
    line-height: 42cqw;
    left: 34cqw;
    font-size: 23cqw;
    letter-spacing: -2cqw;
    color: var(--ink);
    animation: pages var(--d) linear infinite;
  }
  @keyframes step {
    to {
      translate: 0 24cqw;
    }
  }
  @keyframes pages {
    to {
      translate: 0 -84cqw;
    }
  }
`

export function Scene() {
  return (
    <article>
      <i />
      <section>
        Intro
        <br />
        Work
        <br />
        About
      </section>
      <b>
        01
        <br />
        02
        <br />
        03
      </b>
    </article>
  )
}
