export const css = /* css */ `
  .view {
    background: #ffe2c0;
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
    color: #fff7f1;
    font-size: 24cqw;
    transform: rotate(-9deg);
    -webkit-text-stroke: 0.45cqw #461439;
    animation: depth var(--d) var(--ease) infinite;
  }
  @keyframes depth {
    0%,
    100% {
      translate: 0 1cqw;
      text-shadow: 0.5cqw 0.5cqw 0 #461439;
    }
    50% {
      translate: -1.7cqw -2cqw;
      text-shadow:
        0.4cqw 0.6cqw 0 var(--ink),
        0.8cqw 1.2cqw 0 var(--ink),
        1.2000000000000002cqw 1.7999999999999998cqw 0 var(--ink),
        1.6cqw 2.4cqw 0 var(--ink),
        2cqw 3cqw 0 var(--ink),
        2.4000000000000004cqw 3.5999999999999996cqw 0 var(--ink),
        2.8000000000000003cqw 4.2cqw 0 var(--ink),
        3.2cqw 4.8cqw 0 var(--ink),
        3.6cqw 5.3999999999999995cqw 0 var(--ink),
        4cqw 6cqw 0 #461439,
        5cqw 8cqw 0 #4614392b;
    }
  }
`

export function Scene() {
  return <h2>POP!</h2>
}
