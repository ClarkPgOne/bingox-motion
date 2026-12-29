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
    background: linear-gradient(40deg, #273776, var(--ink));
    animation: lift var(--d) var(--ease) infinite;
  }
  b {
    inset: 0;
    border: 1cqw solid var(--ink);
    border-radius: inherit;
    transform: perspective(20cqw) rotateX(70deg);
    animation: base var(--d) var(--ease) infinite;
    z-index: -1;
  }
  @keyframes lift {
    45%,
    65% {
      transform: translateY(-6cqw) rotate(-4deg);
    }
  }
  @keyframes base {
    0%,
    100% {
      opacity: 0;
      translate: 0 6cqw;
    }
    45%,
    65% {
      opacity: 1;
      translate: 0 18cqw;
      rotate: 4deg;
    }
  }
`
export function Scene() {
  return (
    <section>
      <svg viewBox="0 0 24 24">
        <path d="M3 18H21M6 13L12 7L18 13M12 7V20" />
      </svg>
      <b />
      <span>Elevate</span>
    </section>
  )
}
