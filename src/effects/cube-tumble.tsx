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
    border-bottom: 0.7cqw solid var(--ink);
  }
  b {
    bottom: 0;
    border: 5cqw solid transparent;
    border-bottom: 11cqw solid var(--ink);
  }
  i {
    bottom: 0;
    left: 0;
    width: 7cqw;
    height: 7cqw;
    background: var(--ink);
    border-radius: 1.5cqw;
    animation: flip var(--d) var(--ease) infinite;
  }
  @keyframes flip {
    0%,
    100% {
      translate: 0;
    }
    25% {
      translate: 16cqw -17cqw;
      rotate: 135deg;
    }
    50% {
      translate: 33cqw;
      rotate: 270deg;
    }
    75% {
      translate: 16cqw -17cqw;
      rotate: 135deg;
    }
  }
`

export function Scene() {
  return (
    <section>
      <b />
      <i />
    </section>
  )
}
