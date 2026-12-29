export const css = /* css */ `
  .view {
    background: #f1eaff;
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
    font-size: 23cqw;
  }
  b {
    display: block;
    clip-path: inset(0 0 50%);
    animation: slice var(--d) var(--ease) infinite;
    --way: 1;
  }
  b + b {
    position: absolute;
    inset: 0;
    color: #211449;
    clip-path: inset(49% 0 0);
    --way: -1;
  }
  @keyframes slice {
    0%,
    100% {
      transform: translate(calc(var(--way) * 9cqw), calc(var(--way) * -1cqw));
    }
    34%,
    73% {
      transform: none;
    }
  }
`

export function Scene() {
  return (
    <h2>
      <b>SPLIT</b>
      <b>SPLIT</b>
    </h2>
  )
}
