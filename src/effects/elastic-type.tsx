export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  div {
    font-size: 14cqw;
    letter-spacing: -0.8cqw;
    font-weight: 750;
    line-height: 1.24;
  }
  i {
    font-style: normal;
    display: inline-block;
    animation: move var(--d) var(--ease) infinite;
    animation-delay: calc(var(--i) * var(--d) * 0.047);
  }
  i {
    transform-origin: bottom;
  }
  @keyframes move {
    0%,
    50%,
    100% {
      transform: none;
    }
    12% {
      transform: scale(1.08, 0.72);
    }
    25% {
      transform: scale(0.87, 1.46);
    }
    40% {
      transform: scale(1.04, 0.9);
    }
  }
`

export function Scene() {
  return (
    <div>
      {[...'Stretch'].map((letter, i) => (
        <i style={`--i:${i}`}>{letter}</i>
      ))}
    </div>
  )
}
