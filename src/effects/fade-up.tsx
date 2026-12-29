export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  b {
    font-size: 12cqw;
    letter-spacing: -0.6cqw;
    animation: move var(--d) var(--ease) infinite;
  }
  @keyframes move {
    0% {
      opacity: 0.08;
      transform: translateY(18cqw);
    }
    37%,
    68% {
      opacity: 1;
      transform: none;
    }
    100% {
      opacity: 0.08;
      transform: translateY(-18cqw);
    }
  }
`

export function Scene() {
  return <b>Rise up</b>
}
