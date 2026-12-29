export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  section {
    display: flex;
    gap: 3cqw;
    position: absolute;
    left: 8cqw;
    animation: move var(--d) var(--ease) infinite;
  }
  i {
    display: grid;
    place-items: center;
    font: 700 8cqw Arial;
    background: linear-gradient(145deg, #fff5, transparent), var(--ink);
    color: white;
    filter: hue-rotate(calc(35deg * var(--i)));
    width: 37cqw;
    height: 36cqw;
    border-radius: 3cqw;
  }
  @keyframes move {
    to {
      transform: translateX(-153cqw);
    }
  }
`

export function Scene() {
  return (
    <section>
      {Array.from({ length: 6 }, (_, i) => (
        <i style={`--i:${i}`}>0{i + 1}</i>
      ))}
    </section>
  )
}
