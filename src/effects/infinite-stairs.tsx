export const css = /* css */ `
  .view {
    background: #151c1b;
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
    font-size: 16cqw;
    line-height: 0.79;
    transform: skewY(-9deg);
  }
  b {
    display: block;
    animation: step var(--d) var(--ease) infinite;
  }
  b:nth-child(2) {
    animation-direction: reverse;
    color: transparent;
    -webkit-text-stroke: 0.33cqw var(--ink);
    animation-delay: calc(var(--d) * -0.5);
  }
  @keyframes step {
    0%,
    100% {
      transform: translateX(-6cqw) skew(-12deg);
    }
    50% {
      transform: translateX(6cqw) skew(12deg);
    }
  }
`

export function Scene() {
  return (
    <h2>
      <b>SHIFT</b>
      <b>SHIFT</b>
      <b>SHIFT</b>
    </h2>
  )
}
