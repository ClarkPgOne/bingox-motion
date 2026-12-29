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
    width: 24cqw;
    background: conic-gradient(transparent, var(--ink));
    mask: radial-gradient(closest-side, transparent 74%, #000 76%);
  }
  @keyframes move {
    to {
      transform: rotate(1turn);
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
