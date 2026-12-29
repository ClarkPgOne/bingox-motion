export const css = /* css */ `
  .view {
    background: #212843;
    color: var(--ink);
  }
  h2 {
    margin: 0;
    font:
      900 17cqw/1.16 'Helvetica Neue',
      Arial,
      sans-serif;
    letter-spacing: -0.065em;
    position: relative;
    white-space: nowrap;
  }
  span {
    display: inline-block;
  }
  h2 {
    font-size: 22cqw;
    display: flex;
  }
  span {
    animation: spread var(--d) var(--ease) infinite;
    --space: calc(var(--i) - 1.5);
  }
  @keyframes spread {
    0%,
    100% {
      transform: translateX(calc(var(--space) * -4cqw)) scale(0.69, 1.42);
    }
    50% {
      transform: translateX(calc(var(--space) * 5cqw)) scale(1.12, 0.87);
      color: #ff9467;
    }
  }
`

export function Scene() {
  return (
    <h2>
      {Array.from('WIDE').map((letter, i) => (
        <span style={'--i:' + i}>{letter}</span>
      ))}
    </h2>
  )
}
