export const css = /* css */ `
  .view {
    background: radial-gradient(
      ellipse at 50% 68%,
      color-mix(in srgb, var(--ink) 31%, #10122a),
      #080a18 72%
    );
  }
  section {
    position: relative;
    display: flex;
    gap: 2.6cqw;
    justify-content: center;
    align-items: center;
    min-width: 47cqw;
    height: 16cqw;
    padding-inline: 5.5cqw;
    border-radius: 5cqw;
    background: var(--ink);
    box-shadow: 0 2cqw 7cqw color-mix(in srgb, var(--ink) 45%, transparent);
    font:
      750 4.5cqw Arial,
      sans-serif;
    isolation: isolate;
  }
  span {
    z-index: 1;
  }
  b,
  i,
  em {
    display: block;
    position: absolute;
  }
  svg {
    width: 8cqw;
    height: 8cqw;
    fill: none;
    stroke: currentColor;
    stroke-width: 2.1;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  section {
    background: #111f26;
    color: var(--ink);
    border: 0.4cqw solid currentColor;
    border-radius: 2cqw;
    overflow: hidden;
    font-family: monospace;
  }
  svg path + path {
    animation: cursor var(--d) var(--ease) infinite;
  }
  i {
    left: 0;
    height: 1.6cqw;
    bottom: 0;
    background: var(--ink);
    box-shadow: 0 0 4cqw var(--ink);
    animation: run var(--d) var(--ease) infinite;
  }
  @keyframes cursor {
    15%,
    45%,
    75% {
      opacity: 0;
    }
    0%,
    30%,
    60%,
    100% {
      opacity: 1;
    }
  }
  @keyframes run {
    0%,
    12% {
      width: 0;
    }
    63%,
    88%,
    100% {
      width: 100%;
    }
    100% {
      opacity: 0;
    }
  }
`
export function Scene() {
  return (
    <section>
      <svg viewBox="0 0 24 24">
        <path d="M3 5L10 12L3 19" />
        <path d="M13 19H21" />
      </svg>
      <i />
      <span>Run</span>
    </section>
  )
}
