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
    border-radius: 1.5cqw;
    transform: skew(-12deg);
    background: #170f25;
    color: #fff;
    border: 0.6cqw solid var(--ink);
  }
  b {
    height: 1cqw;
    background: white;
    width: 62cqw;
    box-shadow: 0 0 2cqw 1cqw var(--ink);
    animation: cut var(--d) var(--ease) infinite;
  }
  svg {
    animation: arm var(--d) var(--ease) infinite;
  }
  @keyframes cut {
    0%,
    24%,
    70%,
    100% {
      scale: 0 1;
      rotate: -28deg;
    }
    42% {
      scale: 1;
      rotate: -17deg;
    }
    55% {
      scale: 1;
      rotate: 13deg;
    }
  }
  @keyframes arm {
    24% {
      rotate: -66deg;
    }
    48% {
      rotate: 97deg;
    }
  }
`
export function Scene() {
  return (
    <section>
      <svg viewBox="0 0 24 24">
        <path d="M3 21L9 15M4 11L13 20M8 15L16 3L22 2L21 8L10 17Z" />
      </svg>
      <b />
      <span>Battle</span>
    </section>
  )
}
