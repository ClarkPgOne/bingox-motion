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
  article {
    background: var(--ink);
  }
  b {
    bottom: 8cqw;
    left: 6cqw;
    font: 700 9cqw Arial;
    color: white;
    animation: lift var(--d) linear infinite;
  }
  i {
    inset: -4cqw 0 0;
    border-radius: 3cqw;
    background: white;
    box-shadow: 0 3cqw 5cqw #15234455;
    animation: article var(--d) linear infinite;
  }
  i:before {
    content: '';
    position: absolute;
    inset: 7cqw;
    background: repeating-linear-gradient(#d2ddea 0 2cqw, transparent 2cqw 6cqw);
  }
  @keyframes article {
    to {
      translate: 0 -34cqw;
    }
  }
  @keyframes lift {
    from {
      translate: 0 10cqw;
    }
    to {
      translate: 0;
    }
  }
`

export function Scene() {
  return (
    <article>
      <b>Contact ↗</b>
      <i />
    </article>
  )
}
