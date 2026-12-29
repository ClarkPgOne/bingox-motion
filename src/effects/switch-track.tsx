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
    border-radius: 20cqw;
    overflow: hidden;
    background: linear-gradient(100deg, var(--ink), #fc7930);
  }
  svg {
    animation: skip var(--d) var(--ease) infinite;
  }
  span {
    animation: skip var(--d) var(--ease) infinite reverse;
  }
  @keyframes skip {
    0%,
    20%,
    100% {
      translate: 0;
    }
    44% {
      translate: 42cqw;
      opacity: 1;
    }
    45% {
      opacity: 0;
    }
    46% {
      opacity: 0;
      translate: -39cqw;
    }
    75% {
      translate: 1cqw;
      opacity: 1;
    }
  }
`
export function Scene() {
  return (
    <section>
      <svg viewBox="0 0 24 24">
        <path fill="currentColor" d="M2 5L12 12L2 19ZM12 5L21 12L12 19Z" />
      </svg>
      <span>Next</span>
    </section>
  )
}
