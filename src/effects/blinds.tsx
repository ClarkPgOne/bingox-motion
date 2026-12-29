export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  section {
    position: relative;
    isolation: isolate;
    width: 66cqw;
    height: 40cqw;
    border-radius: 3cqw;
    overflow: hidden;
    box-shadow: 0 2cqw 5cqw #14234b15;
    background: white;
    display: grid;
    place-items: center;
  }
  section > b {
    display: grid;
    position: absolute;
    inset: 0;
    place-items: center;
    background: var(--ink);
    color: white;
    animation: move var(--d) var(--ease) infinite;
  }
  b,
  section {
    font: 700 10cqw Arial;
    letter-spacing: -0.5cqw;
  }
  div {
    position: absolute;
    inset: 0;
    display: flex;
  }
  i {
    flex: 1;
    position: relative;
    overflow: hidden;
    background: var(--ink);
    animation: move var(--d) var(--ease) infinite;
    animation-delay: calc(var(--d) * var(--i) * 0.032);
  }
  i:before {
    content: '02';
    position: absolute;
    top: 0;
    bottom: 0;
    left: calc(-100% * var(--i));
    width: 66cqw;
    display: grid;
    place-items: center;
    font: 700 10cqw Arial;
    color: white;
  }
  @keyframes move {
    0%,
    78%,
    100% {
      transform: translateY(-101%);
    }
    29%,
    52% {
      transform: none;
    }
  }
`

export function Scene() {
  return (
    <section>
      01
      <div>
        {Array.from({ length: 6 }, (_, i) => (
          <i style={`--i:${i}`} />
        ))}
      </div>
    </section>
  )
}
