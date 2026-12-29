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
    border-radius: 2cqw;
    padding-left: 21cqw;
    background: linear-gradient(100deg, #ff9346, var(--ink));
  }
  i {
    font: 900 4cqw Arial;
    left: -2cqw;
    padding: 5.6cqw 2.5cqw;
    background: #ffdc70;
    color: #792233;
    border-radius: 2cqw;
    border-right: 0.54cqw dashed #fff;
    animation: tear var(--d) var(--ease) infinite;
  }
  b {
    left: 10cqw;
    font-size: 7cqw;
    rotate: 90deg;
    animation: cut var(--d) var(--ease) infinite;
  }
  @keyframes cut {
    0%,
    100% {
      translate: 0 -13cqw;
      opacity: 0;
    }
    14% {
      opacity: 1;
    }
    57%,
    75% {
      translate: 0 13cqw;
      opacity: 1;
    }
    79% {
      opacity: 0;
    }
  }
  @keyframes tear {
    0%,
    48%,
    100% {
      transform: none;
    }
    67%,
    76% {
      transform: translate(-7cqw, 5cqw) rotate(-17deg);
    }
  }
`
export function Scene() {
  return (
    <section>
      <i>−25%</i>
      <b>✂</b>
      <span>Claim</span>
    </section>
  )
}
