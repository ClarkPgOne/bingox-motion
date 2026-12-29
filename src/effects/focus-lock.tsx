export const css = /* css */ `
  .view {
    background: #122737;
    color: var(--ink);
  }
  div {
    width: 30cqw;
    height: 30cqw;
    display: grid;
    place-items: center;
    position: relative;
  }
  b,
  i {
    grid-area: 1/1;
    display: block;
    background: var(--ink);
  }
  i {
    position: absolute;
    top: 0;
    left: 0;
    width: 8cqw;
    height: 8cqw;
    border: 1.6cqw solid var(--ink);
    border-right: none;
    border-bottom: none;
    background: none;
    border-top-left-radius: 3cqw;
    rotate: calc(var(--i) * 90deg);
    transform-origin: 15cqw 15cqw;
    animation: lock var(--d) var(--ease) infinite;
  }
  b {
    width: 10cqw;
    height: 10cqw;
    border-radius: 50%;
    animation: dot var(--d) var(--ease) infinite;
  }
  @keyframes lock {
    45%,
    70% {
      transform: translate(5cqw, 5cqw);
    }
  }
  @keyframes dot {
    0%,
    30%,
    100% {
      scale: 0.26;
      opacity: 0.4;
    }
    48%,
    70% {
      box-shadow: 0 0 4cqw var(--ink);
    }
  }
`

export function Scene() {
  return (
    <div>
      {Array.from({ length: 4 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
      <b />
    </div>
  )
}
