export const css = /* css */ `
  .view {
    background: #171d2d;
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
    font-size: 21cqw;
    letter-spacing: 0;
  }
  span {
    animation: spot var(--d) var(--ease) infinite;
    animation-delay: calc(var(--d) * (var(--i) * 0.11 - 0.35));
  }
  @keyframes spot {
    0%,
    60%,
    100% {
      color: #44506a;
    }
    27% {
      color: #fff9b1;
      text-shadow:
        0 0 1cqw var(--ink),
        0 0 6cqw var(--ink);
      transform: scale(1.26) translateY(-1.5cqw);
    }
  }
`

export function Scene() {
  return (
    <h2>
      {Array.from('LIGHT').map((letter, i) => (
        <span style={'--i:' + i}>{letter}</span>
      ))}
    </h2>
  )
}
