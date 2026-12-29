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
  div {
    rotate: 45deg;
  }
  i {
    width: 9cqw;
    height: 9cqw;
    rotate: calc(var(--i) * 90deg);
    transform-origin: 100% 100%;
    position: absolute;
    right: 50%;
    bottom: 50%;
    animation: fold var(--d) var(--ease) infinite;
    animation-delay: calc(var(--i) * var(--d) * -0.25);
  }
  @keyframes fold {
    0%,
    100% {
      transform: perspective(30cqw) rotateX(0);
      filter: brightness(0.78);
    }
    40% {
      transform: perspective(30cqw) rotateX(-85deg);
      filter: brightness(1.4);
    }
    70% {
      transform: none;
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
