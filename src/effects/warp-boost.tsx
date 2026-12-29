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
    background: linear-gradient(120deg, #5226bd, var(--ink), #e662ea);
    border: 0.42cqw solid #ffffff85;
  }
  svg {
    filter: drop-shadow(0 0 1.5cqw white);
    animation: blast var(--d) var(--ease) infinite;
  }
  i {
    height: 0.8cqw;
    left: -23cqw;
    width: 23cqw;
    background: linear-gradient(90deg, transparent, white);
    box-shadow:
      0 2.3cqw 1cqw #c986ff,
      0 -2.3cqw 1cqw #af88ff;
    animation: tail var(--d) var(--ease) infinite;
  }
  @keyframes blast {
    22% {
      transform: translate(-2cqw, 2cqw) rotate(-17deg);
    }
    48%,
    64% {
      transform: translate(29cqw, -23cqw) rotate(16deg);
      opacity: 0;
    }
    66% {
      transform: translate(-17cqw, 12cqw);
      opacity: 0;
    }
  }
  @keyframes tail {
    0%,
    19%,
    70%,
    100% {
      opacity: 0;
    }
    30% {
      opacity: 1;
      translate: 0;
    }
    65% {
      translate: 62cqw;
      opacity: 0.7;
    }
  }
`
export function Scene() {
  return (
    <section>
      <svg viewBox="0 0 28 28">
        <path d="M7 15Q14 3 25 3Q25 15 13 21ZM9 13H3L8 8H14M15 19V25L20 20V14M9 19L3 25" />
        <circle cx="18" cy="10" r="2" />
      </svg>
      <i />
      <span>Boost</span>
    </section>
  )
}
