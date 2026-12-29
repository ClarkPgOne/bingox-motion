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
  @keyframes move {
    0%,
    54%,
    100% {
      transform: translateY(0);
    }
    25% {
      transform: translateY(-6.5cqw) rotate(-7deg);
    }
  }
`

export function Scene() {
  return (
    <div>
      {[...'Rhythm'].map((letter, i) => (
        <i style={`--i:${i}`}>{letter}</i>
      ))}
    </div>
  )
}
