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
    background: linear-gradient(#ffda9b, #f9b661);
    color: #752523;
    overflow: hidden;
    border-radius: 2cqw;
    padding-left: 16cqw;
  }
  i {
    background: #ffe2aa;
    inset: 0;
    clip-path: polygon(0 0, 100% 0, 50% 83%);
    transform-origin: top;
    animation: fold var(--d) var(--ease) infinite;
  }
  b {
    left: 7cqw;
    border: 0.55cqw double #ffc668;
    background: var(--ink);
    border-radius: 50%;
    width: 10cqw;
    text-align: center;
    line-height: 9cqw;
    color: #ffda8b;
    animation: seal var(--d) var(--ease) infinite;
  }
  @keyframes fold {
    0%,
    100% {
      scale: 1 0;
    }
    34%,
    77% {
      scale: 1 1;
    }
  }
  @keyframes seal {
    0%,
    22%,
    100% {
      opacity: 0;
      scale: 3;
      rotate: -50deg;
    }
    45%,
    78% {
      scale: 1;
      opacity: 1;
    }
  }
`
export function Scene() {
  return (
    <section>
      <i />
      <b>✦</b>
      <span>Seal</span>
    </section>
  )
}
