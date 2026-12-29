export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  section {
    display: grid;
    place-items: center;
  }
  i {
    grid-area: 1/1;
    width: 95cqw;
    height: 65cqw;
    border: 0.6cqw solid var(--ink);
    border-radius: 9cqw;
    animation: move var(--d) var(--ease) infinite;
    animation-delay: calc(-0.17 * var(--d) * var(--i));
  }
  @keyframes move {
    0% {
      transform: scale(0.05);
      opacity: 0;
    }
    50% {
      opacity: 1;
    }
    100% {
      transform: scale(1.14);
      opacity: 0;
    }
  }
`

export function Scene() {
  return (
    <section>
      {Array.from({ length: 6 }, (_, i) => (
        <i style={`--i:${i}`} />
      ))}
    </section>
  )
}
