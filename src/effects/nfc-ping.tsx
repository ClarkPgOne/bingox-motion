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
  b {
    left: 8cqw;
    width: 1.7cqw;
    height: 1.7cqw;
    border-radius: 50%;
    background: white;
  }
  i {
    left: 8.5cqw;
    width: calc(3cqw + var(--i) * 2cqw);
    aspect-ratio: 0.5;
    border-radius: 0 10cqw 10cqw 0;
    border-right: 0.9cqw solid white;
    animation: read var(--d) var(--ease) infinite;
    animation-delay: calc(var(--i) * var(--d) * 0.15);
  }
  span {
    translate: 5cqw;
  }
  @keyframes read {
    0%,
    100% {
      opacity: 0.18;
      scale: 0.7;
    }
    50% {
      opacity: 1;
      scale: 1;
    }
  }
`

export function Scene() {
  return (
    <section>
      <b />
      {Array.from({ length: 3 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
      <span>Tap</span>
    </section>
  )
}
