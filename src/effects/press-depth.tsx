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
    background: linear-gradient(#fff3, transparent), var(--ink);
    box-shadow:
      0 2cqw #a71135,
      0 3cqw #46142c,
      0 4cqw 0 2cqw #252039;
    letter-spacing: 0.6cqw;
    border: 0.7cqw solid #ffaaa1;
    animation: push var(--d) var(--ease) infinite;
  }
  b {
    inset: -6cqw;
    border: 0.5cqw solid var(--ink);
    border-radius: 8cqw;
    animation: wave var(--d) var(--ease) infinite;
  }
  @keyframes push {
    28%,
    48% {
      translate: 0 2.5cqw;
      box-shadow:
        0 0.4cqw #8b1034,
        0 1cqw 0 2cqw #252039;
    }
  }
  @keyframes wave {
    0%,
    30%,
    100% {
      scale: 0.7;
      opacity: 0;
    }
    39% {
      opacity: 1;
    }
    78% {
      opacity: 0;
      scale: 1.65;
    }
  }
`
export function Scene() {
  return (
    <section>
      <b />
      <span>START</span>
    </section>
  )
}
