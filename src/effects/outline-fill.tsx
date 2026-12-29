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
    font-size: 18cqw;
    letter-spacing: -1cqw;
    color: transparent;
    -webkit-text-stroke: 0.36cqw var(--ink);
    position: relative;
  }
  div::after {
    position: absolute;
    inset: 0;
    content: 'FLOW';
    color: var(--ink);
    animation: rise var(--d) var(--ease) infinite;
  }
  @keyframes rise {
    0%,
    100% {
      clip-path: polygon(0 80%, 50% 65%, 100% 75%, 100% 100%, 0 100%);
    }
    55% {
      clip-path: polygon(0 4%, 50% 30%, 100% 12%, 100% 100%, 0 100%);
    }
  }
`

export function Scene() {
  return <div>FLOW</div>
}
