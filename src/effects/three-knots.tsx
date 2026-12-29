export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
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
    width: 8cqw;
    height: 8cqw;
    border-radius: 2cqw;
    rotate: calc(var(--i) * 120deg);
    animation: move var(--d) var(--ease) infinite;
  }
  i:nth-child(2) {
    background: #ff844a;
  }
  i:last-child {
    background: #34c69b;
  }
  @keyframes move {
    0%,
    100% {
      transform: translateY(-11cqw);
    }
    40% {
      transform: translate(9cqw, 5cqw) rotate(90deg);
    }
    72% {
      transform: translate(-9cqw, 5cqw) rotate(180deg);
    }
  }
`

export function Scene() {
  return (
    <div>
      {Array.from({ length: 3 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
    </div>
  )
}
