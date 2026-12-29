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
    font-size: 19cqw;
    color: var(--ink);
    animation: split var(--d) var(--ease) infinite;
  }
  @keyframes split {
    0%,
    100% {
      text-shadow: 0 0 transparent;
    }
    55% {
      text-shadow:
        1.5cqw 1.5cqw #ffbf70,
        3cqw 3cqw #ffc8d6;
      transform: translate(-1.5cqw, -1.5cqw);
    }
  }
`

export function Scene() {
  return <div>Echo</div>
}
