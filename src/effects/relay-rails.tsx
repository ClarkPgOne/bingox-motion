export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  section {
    position: relative;
    display: grid;
    place-items: center;
    width: 40cqw;
    height: 33cqw;
  }
  i,
  b {
    display: block;
    position: absolute;
  }
  i {
    left: 2cqw;
    width: 36cqw;
    height: 1cqw;
    background: color-mix(in srgb, var(--ink) 30%, transparent);
    top: calc(8cqw + var(--i) * 8cqw);
  }
  i:after {
    content: '';
    position: absolute;
    top: -2cqw;
    background: var(--ink);
    border-radius: 2cqw;
    width: 7cqw;
    height: 5cqw;
    animation: slide var(--d) var(--ease) infinite;
    animation-delay: calc(var(--i) * var(--d) * -0.14);
  }
  @keyframes slide {
    0%,
    100% {
      translate: 0;
    }
    25%,
    75% {
      scale: 1.5 0.74;
    }
    50% {
      translate: 29cqw;
    }
  }
`

export function Scene() {
  return (
    <section>
      {Array.from({ length: 3 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
    </section>
  )
}
