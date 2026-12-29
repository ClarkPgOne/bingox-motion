export const css = /* css */ `
  .view {
    background: #090b17;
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
    font-style: italic;
    color: white;
    animation: jump var(--d) var(--ease) infinite;
  }
  h2:before,
  h2:after {
    content: 'GLITCH';
    position: absolute;
    inset: 0;
    mix-blend-mode: screen;
    color: var(--ink);
    animation: cut var(--d) linear infinite;
  }
  h2:after {
    color: #ff165a;
    animation-direction: reverse;
  }
  @keyframes cut {
    0%,
    10%,
    28%,
    76%,
    93%,
    100% {
      clip-path: inset(100% 0 0);
      transform: none;
    }
    12%,
    81% {
      clip-path: inset(24% 0 49%);
      transform: translateX(3cqw);
    }
    15%,
    87% {
      clip-path: inset(62% 0 16%);
      transform: translateX(-3cqw);
    }
    20% {
      clip-path: inset(10% 0 75%);
      transform: translateX(1.4cqw);
    }
  }
  @keyframes jump {
    0%,
    14%,
    22%,
    80%,
    90%,
    100% {
      text-shadow:
        0.5cqw 0 #ff1660,
        -0.5cqw 0 var(--ink);
      transform: none;
    }
    17%,
    84% {
      text-shadow:
        1.6cqw 0 #ff1660,
        -1.6cqw 0 var(--ink);
      transform: skew(-9deg);
    }
  }
`

export function Scene() {
  return <h2>GLITCH</h2>
}
