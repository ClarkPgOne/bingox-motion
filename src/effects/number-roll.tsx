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
  div {
    display: flex;
    align-items: center;
    gap: 0.5cqw;
    overflow: hidden;
    height: 1.2em;
    font-variant-numeric: tabular-nums;
  }
  span {
    height: 1.2em;
    animation: roll var(--d) var(--ease) infinite;
    animation-delay: calc(var(--d) * var(--i) * 0.06);
  }
  b {
    display: block;
    height: 1.2em;
  }
  @keyframes roll {
    0%,
    100% {
      transform: translateY(0);
    }
    40%,
    68% {
      transform: translateY(calc(-100% * var(--n)));
    }
  }
`

export function Scene() {
  return (
    <div>
      ¥
      {Array.from({ length: 5 }, (_, i) => (
        <span style={`--i:${i};--n:${i * 2 + 1}`}>
          {[...'0123456789'].map((n) => (
            <b>{n}</b>
          ))}
        </span>
      ))}
    </div>
  )
}
