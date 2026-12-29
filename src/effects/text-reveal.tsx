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
  div {
    overflow: hidden;
  }
  i {
    animation-fill-mode: both;
  }
  @keyframes move {
    0%,
    96%,
    100% {
      transform: translateY(110%);
    }
    22%,
    72% {
      transform: translateY(0);
    }
  }
`

export function Scene() {
  return (
    <div>
      {[...'Reveal'].map((letter, i) => (
        <i style={`--i:${i}`}>{letter}</i>
      ))}
    </div>
  )
}
