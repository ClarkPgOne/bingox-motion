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
  b {
    width: 25cqw;
    height: 6cqw;
    border-bottom: 0.8cqw dotted var(--ink);
    background: color-mix(in srgb, var(--ink) 20%, transparent);
    border-radius: 0 0 5cqw 5cqw;
    top: 4cqw;
    animation: sieve var(--d) var(--ease) infinite;
  }
  i {
    top: 9cqw;
    width: 1.8cqw;
    height: 1.8cqw;
    background: var(--ink);
    border-radius: 50%;
    left: calc(11cqw + var(--i) * 1.33cqw);
    animation: pour var(--d) linear infinite;
    animation-delay: calc(var(--d) * var(--i) * -0.388);
  }
  @keyframes sieve {
    0%,
    100% {
      translate: 3cqw;
    }
    25%,
    75% {
      translate: -3cqw;
    }
    50% {
      translate: 3cqw;
    }
  }
  @keyframes pour {
    0% {
      opacity: 0;
      scale: 0.5;
    }
    20% {
      opacity: 1;
    }
    100% {
      translate: 0 19cqw;
      opacity: 0;
    }
  }
`

export function Scene() {
  return (
    <section>
      <b />
      {Array.from({ length: 14 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
    </section>
  )
}
