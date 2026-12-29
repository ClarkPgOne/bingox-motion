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
  section {
    background: var(--ink);
    height: 20cqw;
    overflow: hidden;
    border-block: 1.6cqw dashed #fff;
    outline: 1cqw solid var(--ink);
  }
  i {
    width: 11cqw;
    height: 13cqw;
    background: #fff9;
    left: calc(var(--i) * 13cqw);
    animation: frame var(--d) linear infinite;
  }
  i:nth-child(odd) {
    background: white;
  }
  @keyframes frame {
    to {
      translate: -26cqw;
    }
  }
`

export function Scene() {
  return (
    <section>
      {Array.from({ length: 6 }, (_, i) => (
        <i style={'--i:' + i}></i>
      ))}
    </section>
  )
}
