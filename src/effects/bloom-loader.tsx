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
  i {
    width: 8cqw;
    height: 13cqw;
    border-radius: 50% 50% 14% 14%;
    rotate: calc(var(--i) * 45deg);
    mix-blend-mode: multiply;
    opacity: 0.6;
    animation: petal var(--d) var(--ease) infinite;
    animation-delay: calc(var(--i) * var(--d) * -0.125);
  }
  @keyframes petal {
    0%,
    100% {
      transform: translateY(-10cqw) rotate(27deg);
    }
    50% {
      transform: translateY(-3cqw) scale(0.62) rotate(-12deg);
    }
  }
`

export function Scene() {
  return (
    <div>
      {Array.from({ length: 8 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
    </div>
  )
}
