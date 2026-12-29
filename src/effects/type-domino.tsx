export const css = /* css */ `
  .view {
    background: #fff2dc;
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
  }
  span {
    transform-origin: 100% 90%;
    animation: fall var(--d) var(--ease) infinite;
    animation-delay: calc(var(--d) * (0.048 * var(--i) - 0.26));
  }
  @keyframes fall {
    0%,
    15%,
    69%,
    100% {
      transform: none;
    }
    31%,
    43% {
      transform: rotate(52deg) translateY(1.8cqw);
    }
    56% {
      transform: rotate(-12deg) translateY(-2cqw);
    }
  }
`

export function Scene() {
  return (
    <h2>
      {Array.from('Impact').map((letter, i) => (
        <span style={'--i:' + i}>{letter}</span>
      ))}
    </h2>
  )
}
