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
    animation: focus var(--d) var(--ease) infinite;
  }
  @keyframes focus {
    0%,
    100% {
      letter-spacing: 0.5cqw;
      filter: blur(1.2cqw);
      opacity: 0.42;
    }
    38%,
    74% {
      letter-spacing: -0.8cqw;
      filter: blur(0);
      opacity: 1;
    }
  }
`

export function Scene() {
  return <div>Focus</div>
}
