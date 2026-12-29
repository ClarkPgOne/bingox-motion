export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  section {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2cqw;
    color: white;
    background: var(--ink);
    border-radius: 5cqw;
    min-width: 42cqw;
    height: 15cqw;
    padding: 0 5cqw;
    font:
      650 4.5cqw Arial,
      sans-serif;
    position: relative;
    overflow: hidden;
    box-shadow: 0 2cqw 5cqw color-mix(in srgb, var(--ink) 24%, transparent);
  }
  svg {
    display: block;
    width: 7cqw;
  }
  i,
  b {
    display: block;
    position: absolute;
  }
  section {
    overflow: visible;
    min-width: 21cqw;
    height: 15cqw;
    border-radius: 2cqw;
  }
  b {
    background: var(--ink);
    left: 0;
    top: -2.3cqw;
    width: 9cqw;
    height: 4cqw;
    border-radius: 1cqw;
  }
  i {
    background: #fff;
    color: var(--ink);
    line-height: 10cqw;
    text-align: center;
    width: 16cqw;
    height: 14cqw;
    font: 700 9cqw Arial;
    border-radius: 1cqw;
    animation: sheet var(--d) var(--ease) infinite;
  }
  em {
    position: absolute;
    inset: 2cqw 0 0;
    background: linear-gradient(#96e6ff, var(--ink));
    border-radius: 2cqw;
    transform-origin: bottom;
    animation: open var(--d) var(--ease) infinite;
  }
  @keyframes sheet {
    37%,
    68% {
      translate: 0 -8cqw;
    }
  }
  @keyframes open {
    31%,
    75% {
      transform: perspective(35cqw) rotateX(-50deg) translateY(1cqw);
    }
  }
`

export function Scene() {
  return (
    <section>
      <b />
      <i>+</i>
      <em />
    </section>
  )
}
