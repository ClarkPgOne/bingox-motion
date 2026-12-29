export const css = /* css */ `
  .view {
    background: color-mix(in srgb, var(--ink) 7%, white);
    color: var(--ink);
  }
  .view {
    background: #191327;
  }
  div {
    font: italic 15cqw Georgia;
    color: #fff;
    animation: light var(--d) var(--ease) infinite;
  }
  @keyframes light {
    0%,
    100% {
      text-shadow:
        0 0 1cqw var(--ink),
        0 0 4cqw var(--ink),
        0 0 12cqw var(--ink);
    }
    39%,
    62% {
      text-shadow: 0 0 0.4cqw var(--ink);
      color: var(--ink);
      opacity: 0.67;
    }
  }
`

export function Scene() {
  return <div>Neon</div>
}
