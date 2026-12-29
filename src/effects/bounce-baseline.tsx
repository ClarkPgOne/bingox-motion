export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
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
    border-bottom: 0.8cqw solid var(--ink);
    line-height: 0.87;
    animation: dip var(--d) var(--ease) infinite;
  }
  span {
    transform-origin: bottom;
    animation: hop var(--d) var(--ease) infinite;
    animation-delay: calc(var(--d) * (var(--i) * 0.047 - 0.19));
  }
  @keyframes hop {
    0%,
    68%,
    100% {
      transform: none;
    }
    27% {
      transform: translateY(-9cqw) scale(0.88, 1.15);
    }
    45% {
      transform: scale(1.11, 0.68);
    }
    56% {
      transform: translateY(-1cqw);
    }
  }
  @keyframes dip {
    40% {
      translate: 0 1cqw;
    }
    70% {
      translate: 0 -1cqw;
    }
  }
`

export function Scene() {
  return (
    <h2>
      {Array.from('BOING').map((letter, i) => (
        <span style={'--i:' + i}>{letter}</span>
      ))}
    </h2>
  )
}
