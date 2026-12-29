export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  section {
    perspective: 80cqw;
    width: 49cqw;
  }
  div {
    background: var(--ink);
    color: white;
    font-size: 8cqw;
    line-height: 20cqw;
    text-align: center;
    font-weight: 700;
    border-radius: 3cqw 3cqw 0 0;
  }
  div + div {
    background: white;
    color: var(--ink);
    border-radius: 0 0 3cqw 3cqw;
    transform-origin: top;
    animation: move var(--d) var(--ease) infinite;
  }
  @keyframes move {
    0% {
      transform: rotateX(170deg);
      filter: brightness(0.76);
    }
    85%,
    100% {
      transform: rotateX(0);
      filter: brightness(1);
    }
  }
`

export function Scene() {
  return (
    <section>
      <div>BingoX</div>
      <div>Motion</div>
    </section>
  )
}
