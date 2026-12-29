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

  svg {
    animation: fan var(--d) var(--ease) infinite;
  }
  i {
    right: 0;
    width: 8cqw;
    height: 0.55cqw;
    background: #adf4ff;
    box-shadow:
      4cqw 3cqw white,
      2cqw -3cqw var(--ink);
    animation: gust var(--d) var(--ease) infinite;
  }
  @keyframes fan {
    to {
      rotate: 1440deg;
    }
  }
  @keyframes gust {
    0%,
    23%,
    57%,
    91%,
    100% {
      opacity: 0;
      translate: 0;
    }
    41%,
    74% {
      opacity: 1;
      translate: 12cqw;
    }
  }
`
export function Scene() {
  return (
    <section>
      <svg viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" />
        <path
          fill="currentColor"
          d="M12 12Q2 2 13 4ZM12 12Q22 22 11 20ZM12 12Q22 2 20 13ZM12 12Q2 22 4 11Z"
        />
      </svg>
      <i />
      <span>Cool</span>
    </section>
  )
}
