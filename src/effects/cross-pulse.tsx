export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  div {
    display: grid;
    place-items: center;
    position: relative;
    width: 24cqw;
    height: 24cqw;
  }
  i,
  b {
    grid-area: 1/1;
    display: block;
    background: var(--ink);
  }
  div {
    grid-template: repeat(7, 3cqw) / repeat(7, 3cqw);
    gap: 1cqw;
    width: auto;
    height: auto;
  }
  i {
    width: 3cqw;
    height: 3cqw;
    grid-row: 4;
    grid-column: calc(var(--i) + 1);
    border-radius: 0.7cqw;
    animation: pulse var(--d) var(--ease) infinite;
    animation-delay: calc(abs(var(--i) - 3) * var(--d) * 0.12);
  }
  i:nth-child(n + 8) {
    grid-row: calc(var(--i) - 6);
    grid-column: 4;
    animation-delay: calc((9 - var(--i)) * var(--d) * 0.12);
  }
  i:nth-child(n + 11) {
    grid-row: calc(var(--i) - 5);
    animation-delay: calc((var(--i) - 9) * var(--d) * 0.12);
  }
  @keyframes pulse {
    0%,
    100% {
      scale: 1;
      opacity: 1;
    }
    50% {
      scale: 0.4;
      opacity: 0.18;
    }
  }
`

export function Scene() {
  return (
    <div>
      {Array.from({ length: 13 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
    </div>
  )
}
