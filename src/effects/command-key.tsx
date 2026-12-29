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
    background: #211d37;
    border: 0.4cqw solid var(--ink);
    gap: 1.5cqw;
  }
  strong {
    background: var(--ink);
    border-radius: 2cqw;
    text-align: center;
    width: 8cqw;
    line-height: 8cqw;
    box-shadow: 0 1.3cqw #43368b;
    animation: key var(--d) var(--ease) infinite;
  }
  strong + strong {
    animation-name: key2;
  }
  span {
    overflow: hidden;
    animation: wide var(--d) var(--ease) infinite;
  }
  @keyframes key {
    20%,
    55% {
      translate: 0 1cqw;
      box-shadow: none;
    }
  }
  @keyframes key2 {
    36%,
    55% {
      translate: 0 1cqw;
      box-shadow: none;
    }
  }
  @keyframes wide {
    0%,
    30%,
    100% {
      width: 0;
    }
    59%,
    80% {
      width: 19cqw;
    }
  }
`
export function Scene() {
  return (
    <section>
      <strong>⌘</strong>
      <strong>K</strong>
      <span>Search</span>
    </section>
  )
}
