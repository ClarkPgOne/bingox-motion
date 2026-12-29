export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  div {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 3cqw;
    position: relative;
  }
  i {
    display: block;
    background: var(--ink);
    border-radius: 50%;
    width: 5cqw;
    aspect-ratio: 1;
    animation: move var(--d) var(--ease) infinite;
    animation-delay: calc(var(--d) * var(--i) * -0.14285714285714285);
  }
  div {
    transform: rotate(-20deg);
  }
  i {
    position: absolute;
    animation-delay: calc(var(--d) * var(--i) * -0.056);
    width: calc(7cqw - var(--i) * 0.76cqw);
  }
  @keyframes move {
    0%,
    100% {
      transform: translate(19cqw, 0);
    }
    25% {
      transform: translate(0, -10cqw);
    }
    50% {
      transform: translate(-19cqw, 0);
    }
    75% {
      transform: translate(0, 10cqw);
    }
  }
`

export function Scene() {
  return (
    <div>
      {Array.from({ length: 7 }, (_, i) => (
        <i style={`--i:${i}`} />
      ))}
    </div>
  )
}
