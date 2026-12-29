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
    animation-delay: calc(var(--d) * var(--i) * -0.1111111111111111);
  }
  div {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.6cqw;
  }
  i {
    border-radius: 1.4cqw;
    width: 7cqw;
  }
  i:nth-child(4) {
    --i: 1 !important;
  }
  i:nth-child(5),
  i:nth-child(7) {
    --i: 2 !important;
  }
  i:nth-child(6),
  i:nth-child(8) {
    --i: 3 !important;
  }
  i:nth-child(9) {
    --i: 4 !important;
  }
  @keyframes move {
    0%,
    55%,
    100% {
      transform: none;
    }
    27% {
      transform: perspective(21cqw) rotateY(90deg) scale(0.6);
      opacity: 0.4;
    }
  }
`

export function Scene() {
  return (
    <div>
      {Array.from({ length: 9 }, (_, i) => (
        <i style={`--i:${i}`} />
      ))}
    </div>
  )
}
