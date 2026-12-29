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
    position: relative;
    color: #262734;
    font-family: Georgia, serif;
    font-style: italic;
    font-weight: 500;
    z-index: 0;
  }
  div:before {
    content: '';
    position: absolute;
    inset: 50% -5% 6%;
    background: var(--ink);
    z-index: -1;
    transform-origin: left;
    animation: mark var(--d) var(--ease) infinite;
    clip-path: polygon(1% 23%, 100% 0, 98% 95%, 0 100%);
  }
  @keyframes mark {
    0%,
    100% {
      transform: scaleX(0);
    }
    36%,
    75% {
      transform: scaleX(1);
    }
  }
`

export function Scene() {
  return <div>Highlight</div>
}
