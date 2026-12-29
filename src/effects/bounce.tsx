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
    animation-delay: calc(var(--d) * var(--i) * -0.3333333333333333);
  }
  @keyframes move {
    0%,
    60%,
    100% {
      transform: translateY(3cqw) scaleY(0.9);
    }
    28% {
      transform: translateY(-4cqw);
    }
  }
`

export function Scene() {
  return (
    <div>
      {Array.from({ length: 3 }, (_, i) => (
        <i style={`--i:${i}`} />
      ))}
    </div>
  )
}
