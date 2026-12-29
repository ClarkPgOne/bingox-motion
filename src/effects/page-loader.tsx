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
  div {
    height: 19cqw;
    background: var(--ink);
    border-radius: 2cqw;
    perspective: 65cqw;
  }
  div:before {
    content: '';
    inset: 1.5cqw;
    background: linear-gradient(90deg, white, #bbd0ff 49%, white 51%);
    position: absolute;
    border-radius: 1cqw;
  }
  i {
    position: absolute;
    width: 13cqw;
    left: 50%;
    height: 15cqw;
    transform-origin: left;
    background: repeating-linear-gradient(#d9e4ff 0 0.7cqw, white 0.7cqw 2.4cqw);
    border: 1.8cqw solid white;
    animation: turn var(--d) var(--ease) infinite;
    animation-delay: calc(var(--d) * var(--i) * -0.25);
  }
  @keyframes turn {
    0%,
    40% {
      transform: rotateY(0deg);
    }
    78%,
    100% {
      transform: rotateY(-180deg);
    }
  }
`

export function Scene() {
  return (
    <div>
      {Array.from({ length: 4 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
    </div>
  )
}
