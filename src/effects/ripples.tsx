export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  div {
    display: grid;
    place-items: center;
  }
  i {
    grid-area: 1/1;
    width: 108cqw;
    aspect-ratio: 1;
    border: 1cqw solid var(--ink);
    border-radius: 50%;
    animation: move var(--d) var(--ease) infinite;
    animation-delay: calc(-0.125 * var(--d) * var(--i));
  }
  @keyframes move {
    0% {
      transform: scale(0.02);
    }
    100% {
      transform: scale(1);
      opacity: 0;
    }
  }
`

export function Scene() {
  return (
    <div>
      {Array.from({ length: 8 }, (_, i) => (
        <i style={`--i:${i}`} />
      ))}
    </div>
  )
}
