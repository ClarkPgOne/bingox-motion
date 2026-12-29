export const css = /* css */ `
  .view {
    background: #19112e;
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
    display: grid;
    font-size: 26cqw;
  }
  b {
    grid-area: 1/1;
    color: transparent;
    -webkit-text-stroke: 0.36cqw var(--ink);
    animation: warp var(--d) linear infinite;
    animation-delay: calc(var(--i) * var(--d) * -0.125);
  }
  @keyframes warp {
    0% {
      opacity: 0;
      transform: scale(0.12);
    }
    24%,
    68% {
      opacity: 1;
    }
    100% {
      opacity: 0;
      transform: scale(3.7);
    }
  }
`

export function Scene() {
  return (
    <h2>
      {Array.from({ length: 8 }, (_, i) => (
        <b style={'--i:' + i}>GO</b>
      ))}
    </h2>
  )
}
