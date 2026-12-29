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
    border-radius: 10cqw;
    overflow: hidden;
    background: #143736;
    border: 0.6cqw solid var(--ink);
  }
  svg {
    animation: tilt var(--d) var(--ease) infinite;
    z-index: 1;
  }
  b {
    width: 63cqw;
    height: 60cqw;
    top: 110%;
    border-radius: 42%;
    background: var(--ink);
    animation: pour var(--d) var(--ease) infinite;
  }
  i {
    width: 2cqw;
    height: 2cqw;
    border-radius: 50%;
    border: 0.3cqw solid white;
    box-shadow:
      4cqw 2cqw #fff8,
      -13cqw 5cqw #fffa,
      11cqw -3cqw #fff9;
    animation: fizz var(--d) var(--ease) infinite;
  }
  @keyframes tilt {
    32% {
      rotate: 67deg;
    }
  }
  @keyframes pour {
    58%,
    78% {
      top: 24%;
      rotate: 123deg;
    }
  }
  @keyframes fizz {
    0%,
    27% {
      translate: 0 16cqw;
    }
    89%,
    100% {
      translate: 0 -14cqw;
    }
  }
`
export function Scene() {
  return (
    <section>
      <svg viewBox="0 0 24 24">
        <path d="M8 2H16M10 2V9L3 22H21L14 9V2M7 15H17" />
      </svg>
      <b />
      <i />
      <span>Mix</span>
    </section>
  )
}
