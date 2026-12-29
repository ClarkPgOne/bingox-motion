export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  div {
    width: 40cqw;
    aspect-ratio: 1;
    position: relative;
    animation: rotate var(--d) var(--ease) infinite;
  }
  i {
    position: absolute;
    left: 45%;
    width: 10%;
    text-align: center;
    font: 600 4cqw Arial;
    transform-origin: 50% 20cqw;
    transform: rotate(calc(360deg / 18 * var(--i)));
  }
  @keyframes rotate {
    to {
      transform: rotate(1turn);
    }
  }
`

export function Scene() {
  return (
    <div>
      {[...'BINGOX · MOTION · '].map((letter, i) => (
        <i style={`--i:${i}`}>{letter}</i>
      ))}
    </div>
  )
}
