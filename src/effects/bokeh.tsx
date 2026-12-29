export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  section {
    position: absolute;
    inset: 0;
    overflow: hidden;
  }
  section {
    background: linear-gradient(135deg, #343075, var(--ink));
  }
  i {
    position: absolute;
    width: calc(5cqw + 1cqw * var(--i));
    border-radius: 50%;
    aspect-ratio: 1;
    background: #fffbeb4a;
    box-shadow: inset 0 0 1cqw #fff8;
    filter: blur(0.7cqw);
    animation: move var(--d) var(--ease) infinite;
    animation-delay: calc(var(--i) * -0.143 * var(--d));
  }
  i:nth-child(even) {
    filter: blur(1.8cqw);
  }
  @keyframes move {
    0%,
    100% {
      transform: translate(0, 7cqw);
    }
    50% {
      transform: translate(5cqw, -10cqw);
    }
  }
`

export function Scene() {
  return (
    <section>
      {Array.from({ length: 17 }, (_, i) => (
        <i style={`--i:${i};left:${((i * 43) % 105) - 10}%;top:${((i * i * 19) % 110) - 15}%`} />
      ))}
    </section>
  )
}
