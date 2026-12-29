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
    background: linear-gradient(25deg, #bb35f4, var(--ink));
  }
  svg {
    overflow: visible;
  }
  svg path + path {
    transform-origin: left center;
    animation: lid var(--d) var(--ease) infinite;
  }
  i {
    top: 0;
    color: #fbea6f;
    text-shadow:
      -12cqw 4cqw #f979cc,
      9cqw 1cqw #68eada,
      17cqw 7cqw #ffab65;
    animation: yay var(--d) var(--ease) infinite;
  }
  @keyframes lid {
    32%,
    72% {
      rotate: -38deg;
      translate: 0 -2cqw;
    }
  }
  @keyframes yay {
    0%,
    21%,
    100% {
      scale: 0;
      opacity: 0;
    }
    49% {
      translate: 1cqw -11cqw;
      scale: 1.35;
      opacity: 1;
    }
    78% {
      translate: 4cqw -8cqw;
      opacity: 0;
    }
  }
`
export function Scene() {
  return (
    <section>
      <svg viewBox="0 0 24 24">
        <path d="M4 10V21H20V10M12 10V21" />
        <path d="M2 7H22V11H2ZM12 7Q0 4 6 2Q10 0 12 7Q18 -3 20 3Q21 6 12 7" />
      </svg>
      <i>✦</i>
      <span>Open</span>
    </section>
  )
}
