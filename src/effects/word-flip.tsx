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
    display: grid;
    perspective: 90cqw;
  }
  b {
    grid-area: 1/1;
    text-align: center;
    animation: flip var(--d) var(--ease) infinite;
    backface-visibility: hidden;
  }
  b + b {
    animation-delay: calc(var(--d) * -0.5);
  }
  @keyframes flip {
    0%,
    32% {
      transform: rotateX(0);
    }
    50%,
    82% {
      transform: rotateX(180deg);
    }
    100% {
      transform: rotateX(360deg);
    }
  }
`

export function Scene() {
  return (
    <div>
      <b>Design</b>
      <b>Motion</b>
    </div>
  )
}
