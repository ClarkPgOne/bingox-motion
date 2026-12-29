export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  section {
    position: absolute;
    inset: 0;
    overflow: hidden;
    background: linear-gradient(#c5e0ff, #edf9ff);
  }
  b {
    position: absolute;
    left: 42%;
    top: 14%;
    width: 15cqw;
    aspect-ratio: 1;
    border-radius: 50%;
    background: #fff;
  }
  i {
    position: absolute;
    inset: calc(34% + var(--i) * 12%) -40% -20%;
    background: var(--ink);
    opacity: calc(0.35 + var(--i) * 0.21);
    clip-path: polygon(
      0 37%,
      10% 63%,
      24% 8%,
      40% 48%,
      60% 5%,
      78% 60%,
      90% 14%,
      100% 29%,
      100% 100%,
      0 100%
    );
    animation: shift var(--d) var(--ease) infinite;
    transition: transform 0.3s;
  }
  .view[data-over] i {
    animation: none;
    transform: translate(calc(var(--x) * var(--i) * -8cqw), calc(var(--y) * var(--i) * -2cqw));
  }
  @keyframes shift {
    0%,
    100% {
      transform: translateX(calc(var(--i) * -9cqw));
    }
    50% {
      transform: translateX(calc(var(--i) * 7cqw));
    }
  }
`

export function Scene() {
  return (
    <section>
      <b />
      {Array.from({ length: 4 }, (_, i) => (
        <i style={`--i:${i}`} />
      ))}
    </section>
  )
}
