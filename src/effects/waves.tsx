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
  i {
    position: absolute;
    inset: 45% -43% auto;
    aspect-ratio: 1;
    background: var(--ink);
    opacity: 0.4;
    border-radius: 43% 48% 46% 47%;
    animation: move var(--d) var(--ease) infinite;
    animation-delay: calc(var(--d) * var(--i) * -0.3);
    transform-origin: 49% 52%;
  }
  @keyframes move {
    to {
      transform: rotate(1turn);
    }
  }
`

export function Scene() {
  return (
    <section>
      {Array.from({ length: 3 }, (_, i) => (
        <i style={`--i:${i}`} />
      ))}
    </section>
  )
}
