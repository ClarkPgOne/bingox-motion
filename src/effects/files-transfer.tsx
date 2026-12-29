export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  div {
    display: grid;
    place-items: center;
    position: relative;
    width: 24cqw;
    height: 24cqw;
  }
  i,
  b {
    grid-area: 1/1;
    display: block;
    background: var(--ink);
  }
  b {
    width: 17cqw;
    height: 12cqw;
    border-radius: 1.4cqw;
    translate: -20cqw 6cqw;
    position: relative;
  }
  b:before {
    content: '';
    position: absolute;
    top: -2cqw;
    border-radius: 1cqw;
    left: 0;
    width: 8cqw;
    height: 4cqw;
    background: var(--ink);
  }
  b + b {
    translate: 20cqw 6cqw;
  }
  i {
    width: 6cqw;
    height: 9cqw;
    background: white;
    box-shadow: 0 0.6cqw 1cqw #28355224;
    border: 1cqw solid #9cc3ff;
    animation: file var(--d) var(--ease) infinite;
    animation-delay: calc(var(--d) * var(--i) * -0.3333);
  }
  @keyframes file {
    0%,
    12% {
      transform: translate(-20cqw, 6cqw);
    }
    48% {
      transform: translate(0, -11cqw) rotate(30deg);
    }
    78%,
    100% {
      transform: translate(20cqw, 6cqw) rotate(0deg);
    }
  }
`

export function Scene() {
  return (
    <div>
      {Array.from({ length: 3 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
      <b />
      <b />
    </div>
  )
}
