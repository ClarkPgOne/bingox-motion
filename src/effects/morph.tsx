export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  div {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 3cqw;
    position: relative;
  }
  i {
    display: block;
    background: var(--ink);
    border-radius: 50%;
    width: 5cqw;
    aspect-ratio: 1;
    animation: move var(--d) var(--ease) infinite;
    animation-delay: calc(var(--d) * var(--i) * -1);
  }
  i {
    width: 21cqw;
    box-shadow: inset 1cqw 1.4cqw 2cqw #fff4;
  }
  @keyframes move {
    0%,
    100% {
      border-radius: 50%;
      transform: rotate(0);
    }
    50% {
      border-radius: 14%;
      transform: rotate(135deg);
    }
  }
`

export function Scene() {
  return (
    <div>
      {Array.from({ length: 1 }, (_, i) => (
        <i style={`--i:${i}`} />
      ))}
    </div>
  )
}
