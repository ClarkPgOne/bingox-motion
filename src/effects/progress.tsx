export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  div {
    width: 62cqw;
    height: 4cqw;
    border-radius: 5cqw;
    background: #d7e2f7;
    overflow: hidden;
  }
  div:before {
    content: '';
    display: block;
    height: 100%;
    background: linear-gradient(80deg, var(--ink), #61cbff);
    border-radius: inherit;
    animation: move var(--d) var(--ease) infinite;
  }
  @keyframes move {
    0% {
      width: 0;
    }
    28% {
      width: 51%;
    }
    55% {
      width: 64%;
    }
    82%,
    100% {
      width: 100%;
    }
  }
`

export function Scene() {
  return <div />
}
