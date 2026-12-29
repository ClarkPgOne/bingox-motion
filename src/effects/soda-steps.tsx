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
  section {
    border-bottom: 0.8cqw solid var(--ink);
    width: 20cqw;
  }
  i {
    bottom: 0;
    width: 4cqw;
    height: 4cqw;
    border-radius: 50%;
    border: 0.75cqw solid var(--ink);
    animation: rise var(--d) linear infinite;
    animation-delay: calc(var(--d) * var(--i) * -0.142857);
  }
  @keyframes rise {
    0% {
      scale: 0.2;
    }
    35% {
      translate: 4cqw -9cqw;
    }
    75% {
      translate: -4cqw -21cqw;
      opacity: 1;
    }
    100% {
      translate: 0 -28cqw;
      opacity: 0;
      scale: 1.6;
    }
  }
`

export function Scene() {
  return (
    <section>
      {Array.from({ length: 7 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
    </section>
  )
}
