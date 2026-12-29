export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  b {
    display: flex;
    gap: 0.4cqw;
    font: 700 10cqw Arial;
  }
  i {
    opacity: 0.2;
    animation: move var(--d) var(--ease) infinite;
    animation-delay: calc(var(--i) * var(--d) * 0.104);
  }
  @keyframes move {
    0% {
      opacity: 0.2;
    }
    14%,
    100% {
      opacity: 1;
    }
  }
`

export function Scene() {
  return (
    <b>
      {[...'BINGOX'].map((letter, i) => (
        <i style={`--i:${i}`}>{letter}</i>
      ))}
    </b>
  )
}
