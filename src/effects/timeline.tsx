export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  section {
    width: 66cqw;
    display: flex;
    justify-content: space-between;
    position: relative;
  }
  section:before,
  section:after {
    position: absolute;
    content: '';
    left: 0;
    top: calc(50% - 0.5cqw);
    height: 1cqw;
    background: white;
    width: 100%;
  }
  section:after {
    background: var(--ink);
    animation: fill var(--d) var(--ease) infinite;
  }
  i {
    display: grid;
    place-items: center;
    z-index: 1;
    background: #fff;
    width: 9cqw;
    aspect-ratio: 1;
    border-radius: 50%;
    font: 600 4cqw Arial;
    animation: move var(--d) var(--ease) infinite;
    animation-delay: calc(var(--d) * var(--i) * 0.21);
  }
  @keyframes fill {
    from {
      width: 4%;
    }
    to {
      width: 100%;
    }
  }
  @keyframes move {
    0%,
    4% {
      background: white;
    }
    9%,
    100% {
      background: var(--ink);
      color: white;
    }
  }
`

export function Scene() {
  return (
    <section>
      {Array.from({ length: 4 }, (_, i) => (
        <i style={`--i:${i}`}>{i + 1}</i>
      ))}
    </section>
  )
}
