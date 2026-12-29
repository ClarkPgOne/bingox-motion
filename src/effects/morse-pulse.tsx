export const css = /* css */ `
  .view {
    background: #1b2620;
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
  div {
    width: 50cqw;
    display: flex;
    gap: 1.5cqw;
    justify-content: center;
  }
  i {
    flex: none;
    width: 3cqw;
    height: 4cqw;
    border-radius: 1.8cqw;
    animation: code var(--d) var(--ease) infinite;
    animation-delay: calc(var(--d) * var(--i) * -0.135);
  }
  @keyframes code {
    0%,
    100% {
      width: 3cqw;
      opacity: 0.25;
    }
    45% {
      width: 10cqw;
      box-shadow: 0 0 3cqw var(--ink);
    }
  }
`

export function Scene() {
  return (
    <div>
      {Array.from({ length: 7 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
    </div>
  )
}
