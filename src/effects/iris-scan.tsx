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
    background: #0a1625;
    border: 0.6cqw solid var(--ink);
    color: var(--ink);
    overflow: hidden;
  }
  i {
    width: 1cqw;
    inset: 0 auto 0 0;
    background: white;
    box-shadow: 0 0 4cqw 1cqw var(--ink);
    animation: pass var(--d) var(--ease) infinite;
  }
  svg {
    animation: blink var(--d) var(--ease) infinite;
  }
  @keyframes pass {
    0%,
    100% {
      left: -7%;
    }
    44%,
    68% {
      left: 107%;
    }
  }
  @keyframes blink {
    30%,
    65% {
      scale: 1.18;
    }
    48% {
      scale: 1 0.05;
    }
  }
`
export function Scene() {
  return (
    <section>
      <svg viewBox="0 0 30 26">
        <path d="M2 13Q15 -6 28 13Q15 32 2 13Z" />
        <circle cx="15" cy="13" r="5" />
        <circle cx="15" cy="13" r="1" />
      </svg>
      <i />
      <span>Verify</span>
    </section>
  )
}
