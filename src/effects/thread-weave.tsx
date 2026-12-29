export const css = /* css */ `
  .view {
    background: #ffedf7;
    color: var(--ink);
  }
  div {
    width: 30cqw;
    height: 30cqw;
    display: grid;
    place-items: center;
    position: relative;
  }
  b,
  i {
    grid-area: 1/1;
    display: block;
    background: var(--ink);
  }
  i {
    width: 23cqw;
    height: 2.3cqw;
    position: absolute;
    mix-blend-mode: multiply;
    top: calc(4cqw + var(--i) * 5cqw);
    border-radius: 2cqw;
    animation: weave var(--d) var(--ease) infinite;
    animation-delay: calc(var(--d) * var(--i) * -0.038);
  }
  i:nth-child(n + 6) {
    top: auto;
    left: calc(4cqw + (var(--i) - 5) * 5cqw);
    width: 2.3cqw;
    height: 23cqw;
    background: #ed5974;
    animation-name: vertical;
  }
  @keyframes weave {
    0%,
    100% {
      scale: 0 1;
      translate: -14cqw;
    }
    32%,
    72% {
      scale: 1;
      translate: 0;
    }
  }
  @keyframes vertical {
    0%,
    100% {
      scale: 1 0;
      translate: 0 14cqw;
    }
    32%,
    72% {
      scale: 1;
      translate: 0;
    }
  }
`

export function Scene() {
  return (
    <div>
      {Array.from({ length: 10 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
    </div>
  )
}
