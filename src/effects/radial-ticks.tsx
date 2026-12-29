export const css = /* css */ `
  .view {
    background: #0a1d27;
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
    rotate: calc(var(--i) * 11.25deg);
    width: 1cqw;
    height: 4cqw;
    border-radius: 1cqw;
    animation: tick var(--d) linear infinite;
    animation-delay: calc(var(--i) * var(--d) * -0.03125);
  }
  @keyframes tick {
    0%,
    100% {
      transform: translateY(-13cqw) scaleY(2.2);
      opacity: 1;
    }
    30%,
    79% {
      transform: translateY(-10cqw);
      opacity: 0.2;
    }
  }
`

export function Scene() {
  return (
    <div>
      {Array.from({ length: 32 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
    </div>
  )
}
