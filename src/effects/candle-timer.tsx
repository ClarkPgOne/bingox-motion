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
    bottom: 0;
    width: 8cqw;
    height: 21cqw;
    background: var(--ink);
    border-radius: 1.4cqw;
    animation: burn var(--d) var(--ease) infinite;
  }
  i:before {
    content: '';
    position: absolute;
    bottom: calc(100% + 1cqw);
    left: 1cqw;
    width: 6cqw;
    height: 7cqw;
    background: #ffbb31;
    border-radius: 0 75% 60% 75%;
    rotate: 44deg;
    box-shadow: 0 0 6cqw #ffc345;
    animation: flame var(--d) var(--ease) infinite;
  }
  @keyframes burn {
    75% {
      height: 7cqw;
    }
  }
  @keyframes flame {
    20%,
    60% {
      rotate: 27deg;
    }
    40% {
      rotate: 59deg;
    }
    75% {
      scale: 0.4;
    }
    84% {
      scale: 1.2;
    }
  }
`

export function Scene() {
  return (
    <section>
      <i />
    </section>
  )
}
