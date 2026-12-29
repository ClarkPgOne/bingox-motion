export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  .view {
    background: var(--ink);
  }
  section {
    display: flex;
    gap: 2cqw;
  }
  b {
    display: grid;
    place-items: center;
    width: 22cqw;
    aspect-ratio: 0.86;
    border-radius: 50%;
    background: white;
  }
  i {
    width: 10cqw;
    aspect-ratio: 1;
    border-radius: 50%;
    background: radial-gradient(circle at 66% 30%, white 12%, #18253d 14%);
    animation: look var(--d) var(--ease) infinite;
    transition: transform 0.15s;
  }
  .view[data-over] i {
    animation: none;
    transform: translate(calc(var(--x) * 5cqw), calc(var(--y) * 6cqw));
  }
  @keyframes look {
    0%,
    100% {
      transform: translate(4cqw, -3cqw);
    }
    38%,
    66% {
      transform: translate(-4cqw, 2cqw);
    }
  }
`

export function Scene() {
  return (
    <section>
      <b>
        <i />
      </b>
      <b>
        <i />
      </b>
    </section>
  )
}
