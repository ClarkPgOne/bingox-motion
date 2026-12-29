export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 8%, white);
    color: var(--ink);
  }
  section {
    position: relative;
    display: grid;
    place-items: center;
    width: 40cqw;
    height: 33cqw;
  }
  i,
  b {
    display: block;
    position: absolute;
  }
  i {
    width: 11cqw;
    height: 6cqw;
    border: 1.3cqw solid var(--ink);
    border-radius: 4cqw;
    rotate: -34deg;
    translate: calc((var(--i) - 1.5) * 6cqw) calc((1.5 - var(--i)) * 4cqw);
    animation: link var(--d) var(--ease) infinite;
    animation-delay: calc(var(--i) * var(--d) * -0.07);
  }
  i:nth-child(even) {
    border-color: #fd913b;
  }
  @keyframes link {
    0%,
    100% {
      transform: translateY(10cqw) rotate(90deg);
      opacity: 0.2;
    }
    39%,
    74% {
      transform: none;
      opacity: 1;
    }
  }
`

export function Scene() {
  return (
    <section>
      {Array.from({ length: 4 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
    </section>
  )
}
