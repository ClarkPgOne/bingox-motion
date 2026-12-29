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
    overflow: visible;
  }
  path {
    animation: part var(--d) var(--ease) infinite;
  }
  path + path {
    animation-name: pull;
  }
  b {
    left: 9cqw;
    animation: spark var(--d) var(--ease) infinite;
  }
  @keyframes part {
    39%,
    72% {
      translate: -3cqw 2cqw;
    }
  }
  @keyframes pull {
    39%,
    72% {
      translate: 3cqw -2cqw;
    }
  }
  @keyframes spark {
    0%,
    21%,
    64%,
    100% {
      scale: 0;
    }
    38% {
      scale: 2;
      rotate: 56deg;
    }
  }
`
export function Scene() {
  return (
    <section>
      <svg viewBox="0 0 28 24">
        <path d="M18 13A5 5 0 0 0 11 6L3 13A5 5 0 0 0 10 20L13 17" />
        <path d="M10 11A5 5 0 0 0 17 18L25 11A5 5 0 0 0 18 4L15 7" />
      </svg>
      <b>✴</b>
      <span>Unlink</span>
    </section>
  )
}
