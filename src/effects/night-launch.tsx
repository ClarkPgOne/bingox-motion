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
    background: #282639;
    border: 1px solid #fff3;
    animation: on var(--d) var(--ease) infinite;
  }
  svg {
    z-index: 2;
  }
  b {
    width: 10cqw;
    height: 10cqw;
    background: repeating-conic-gradient(white 0 5deg, transparent 5deg 30deg);
    border-radius: 50%;
    animation: ray var(--d) var(--ease) infinite;
    z-index: -1;
  }
  @keyframes on {
    34%,
    82% {
      background: var(--ink);
      color: #301e22;
      box-shadow: 0 0 11cqw var(--ink);
    }
  }
  @keyframes ray {
    0%,
    22%,
    75%,
    100% {
      opacity: 0;
    }
    42% {
      opacity: 0.68;
      scale: 4;
      rotate: 30deg;
    }
  }
`
export function Scene() {
  return (
    <section>
      <svg viewBox="0 0 24 26">
        <path d="M9 18C9 14 4 14 4 9A8 8 0 1 1 20 9C20 14 15 14 15 18ZM9 22H15M11 25H13" />
      </svg>
      <b />
      <span>Light</span>
    </section>
  )
}
